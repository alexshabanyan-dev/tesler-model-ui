"use strict";
/*
 * TESLER-UI
 * Copyright (C) 2018-2021 Tesler Contributors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
exports.__esModule = true;
exports.run = void 0;
var path_1 = require("path");
var fs_1 = require("fs");
var stringify = require("json-stable-stringify");
var TJS = require("typescript-json-schema");
function run() {
    var settings = {
        required: true
    };
    var compilerOptions = {
        strictNullChecks: true
    };
    var schemas = ['ScreenMeta', 'ViewMeta', 'WidgetMeta', 'SqlBc'];
    if (!fs_1.existsSync('schemas')) {
        fs_1.mkdirSync('schemas');
    }
    var program = TJS.getProgramFromFiles(schemas.map(function (item) { return path_1.join(__dirname, '../', "src/files/" + item + ".ts"); }), compilerOptions);
    var generator = TJS.buildGenerator(program, settings);
    write(schemas);
    function write(src) {
        src.forEach(function (item) {
            var definition = generator.getSchemaForSymbol(item + "Json");
            fs_1.writeFile("schemas/" + item + ".json", stringifyJson(definition), function (err) {
                if (err) {
                    throw new Error('Unable to write output file: ' + err.message);
                }
            });
        });
    }
}
exports.run = run;
function stringifyJson(src) {
    return stringify(src, { space: 4 }) + '\n\n';
}
if (typeof window === 'undefined' && require.main === module) {
    run();
}
