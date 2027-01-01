package io.zellij.identity;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.Collections;
import java.nio.charset.StandardCharsets;

public class MainActivity extends Activity {
    private static final String HOST="appassets.androidplatform.net";
    private static final String ORIGIN="https://"+HOST+"/";
    private WebView web;
    private ValueCallback<Uri[]> chooser;
    private String pendingExport;
    private boolean trusted(Uri uri) {
        return "https".equals(uri.getScheme()) && HOST.equals(uri.getHost()) && uri.getPort()==-1;
    }
    @Override public void onCreate(Bundle bundle) {
        super.onCreate(bundle);
        web=new WebView(this);
        setContentView(web);
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        web.addJavascriptInterface(new ExportBridge(),"ZellijAndroid");
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r) {
                Uri u=r.getUrl();
                if(trusted(u))return false;
                if(r.isForMainFrame() && "https".equals(u.getScheme()) && "github.com".equals(u.getHost()) && u.getPath()!=null && u.getPath().startsWith("/Abdelbarakh/ZellijIdentity")){
                    try {startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception ignored){}
                }
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r) {
                Uri u=r.getUrl();
                if(!trusted(u)||!"GET".equals(r.getMethod()))return error(403,"Forbidden");
                String name=u.getPath();
                if(name==null || name.equals("/"))name="/index.html";
                if(name.contains("..")||name.contains("\\")||name.indexOf(0)>=0)return error(403,"Forbidden");
                name=name.substring(1);
                String mime=name.endsWith(".mjs")||name.endsWith(".js")?"text/javascript":name.endsWith(".html")?"text/html":name.endsWith(".css")?"text/css":name.endsWith(".svg")?"image/svg+xml":name.endsWith(".webmanifest")?"application/manifest+json":"application/octet-stream";
                try{return new WebResourceResponse(mime,"UTF-8",200,"OK",Collections.singletonMap("Content-Security-Policy","default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'"),getAssets().open(name));}
                catch(IOException ex){return error(404,"Not found");}
            }
        });
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback,FileChooserParams params){
                if(chooser!=null)chooser.onReceiveValue(null);
                chooser=callback;
                Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                i.putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"application/json","text/plain","application/octet-stream"});
                try{startActivityForResult(i,10);return true;}catch(Exception e){chooser=null;callback.onReceiveValue(null);return false;}
            }
        });
        web.loadUrl(ORIGIN);
    }
    private WebResourceResponse error(int code,String reason){return new WebResourceResponse("text/plain","UTF-8",code,reason,Collections.emptyMap(),new ByteArrayInputStream(reason.getBytes(StandardCharsets.UTF_8)));}
    public final class ExportBridge {
        @JavascriptInterface public void saveJson(String payload) {
            saveNamedJson("iam-inventory.json",payload);
        }
        @JavascriptInterface public void saveNamedJson(String name,String payload) {
            if(!"iam-inventory.json".equals(name)&&!"aws-plan.json".equals(name))return;
            if(payload==null||payload.length()>1000000)return;
            runOnUiThread(()->{
                if(web.getUrl()==null||!trusted(Uri.parse(web.getUrl())))return;
                pendingExport=payload;
                Intent i=new Intent(Intent.ACTION_CREATE_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("application/json");
                i.putExtra(Intent.EXTRA_TITLE,name);
                try{startActivityForResult(i,11);}catch(Exception e){pendingExport=null;}
            });
        }
    }
    @Override protected void onActivityResult(int request,int result,Intent data){
        super.onActivityResult(request,result,data);
        if(request==10&&chooser!=null){chooser.onReceiveValue(result==RESULT_OK&&data!=null&&data.getData()!=null?new Uri[]{data.getData()}:null);chooser=null;}
        if(request==11){String payload=pendingExport;pendingExport=null;if(result==RESULT_OK&&data!=null&&data.getData()!=null&&payload!=null){
            try(OutputStream out=getContentResolver().openOutputStream(data.getData())){if(out==null)throw new IOException();out.write(payload.getBytes(StandardCharsets.UTF_8));Toast.makeText(this,"JSON exported",Toast.LENGTH_SHORT).show();}
            catch(IOException e){Toast.makeText(this,"Export failed",Toast.LENGTH_SHORT).show();}
        }}
    }
    @Override protected void onDestroy(){web.destroy();super.onDestroy();}
}
