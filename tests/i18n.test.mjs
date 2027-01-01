import test from "node:test";
import assert from "node:assert/strict";
import {labels} from "../docs/i18n.mjs";
test("eleven locales have complete navigation vocabulary",()=>{assert.equal(Object.keys(labels).length,11);for(const l of Object.values(labels)){assert.equal(l.length,11);assert.ok(l.every(x=>typeof x==="string"&&x.length>0))}});
import {dictionaries} from "../docs/i18n.mjs";
test("localized operational dictionaries contain all 44 keys",()=>{assert.equal(Object.keys(dictionaries).length,10);for(const d of Object.values(dictionaries)){assert.equal(Object.keys(d).length,44);assert.ok(Object.values(d).every(x=>typeof x==="string"&&x.length>0))}});
