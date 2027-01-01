import test from "node:test";
import assert from "node:assert/strict";
import {labels} from "../docs/i18n.mjs";
test("eleven locales have complete navigation vocabulary",()=>{assert.equal(Object.keys(labels).length,11);for(const l of Object.values(labels)){assert.equal(l.length,11);assert.ok(l.every(x=>typeof x==="string"&&x.length>0))}});
