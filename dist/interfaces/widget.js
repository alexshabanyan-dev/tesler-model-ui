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
exports.FieldType = exports.PositionTypes = exports.WidgetTypes = void 0;
var WidgetTypes;
(function (WidgetTypes) {
    WidgetTypes["Info"] = "Info";
    WidgetTypes["Form"] = "Form";
    WidgetTypes["List"] = "List";
    WidgetTypes["DataGrid"] = "DataGrid";
    WidgetTypes["AssocListPopup"] = "AssocListPopup";
    WidgetTypes["PickListPopup"] = "PickListPopup";
    WidgetTypes["PickListPopupForDMN"] = "PickListPopupForDMN";
    WidgetTypes["HeaderWidget"] = "HeaderWidget";
    WidgetTypes["SecondLevelMenu"] = "SecondLevelMenu";
    WidgetTypes["ThirdLevelMenu"] = "ThirdLevelMenu";
    WidgetTypes["FourthLevelMenu"] = "FourthLevelMenu";
    WidgetTypes["WidgetCreator"] = "WidgetCreator";
    WidgetTypes["Pivot"] = "Pivot";
    WidgetTypes["DimFilter"] = "DimFilter";
    WidgetTypes["Text"] = "Text";
    WidgetTypes["FlatTree"] = "FlatTree";
    WidgetTypes["FlatTreePopup"] = "FlatTreePopup";
    /**
     * Navigation tabs widget to be excluded from the widget stream
     */
    WidgetTypes["ViewNavigation"] = "ViewNavigation";
    /**
     * Navigation tabs widget to be displayed in the widget stream
     */
    WidgetTypes["NavigationTabs"] = "NavigationTabs";
})(WidgetTypes = exports.WidgetTypes || (exports.WidgetTypes = {}));
/**
 * Description of possible positioning options
 */
var PositionTypes;
(function (PositionTypes) {
    PositionTypes["Top"] = "Top";
    PositionTypes["Bottom"] = "Bottom";
    PositionTypes["TopAndBottom"] = "TopAndBottom";
})(PositionTypes = exports.PositionTypes || (exports.PositionTypes = {}));
var FieldType;
(function (FieldType) {
    FieldType["number"] = "number";
    FieldType["input"] = "input";
    FieldType["monthYear"] = "monthYear";
    FieldType["date"] = "date";
    FieldType["dateTime"] = "dateTime";
    FieldType["dateTimeWithSeconds"] = "dateTimeWithSeconds";
    FieldType["checkbox"] = "checkbox";
    /**
     * @deprecated TODO: project-specific, remove in 2.0.0
     */
    FieldType["checkboxSql"] = "checkboxSql";
    FieldType["DMN"] = "DMN";
    FieldType["pickList"] = "pickList";
    FieldType["inlinePickList"] = "inline-pickList";
    FieldType["dictionary"] = "dictionary";
    FieldType["hidden"] = "hidden";
    FieldType["text"] = "text";
    FieldType["percent"] = "percent";
    FieldType["fileUpload"] = "fileUpload";
    FieldType["money"] = "money";
    /**
     * @deprecated TODO: project-specific, remove in 2.0.0
     */
    FieldType["comboCondition"] = "combo-condition";
    FieldType["richText"] = "richText";
    FieldType["printForm"] = "printForm";
    FieldType["multifield"] = "multifield";
    FieldType["multivalue"] = "multivalue";
    FieldType["multivalueHover"] = "multivalueHover";
    FieldType["hint"] = "hint";
    FieldType["radio"] = "radio";
})(FieldType = exports.FieldType || (exports.FieldType = {}));
