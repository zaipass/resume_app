"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["pages/editor/index"],{

/***/ "./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/editor/index!./src/pages/editor/index.tsx":
/*!******************************************************************************************************************!*\
  !*** ./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/editor/index!./src/pages/editor/index.tsx ***!
  \******************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ EditorPage; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _services_cloud__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/cloud */ "./src/services/cloud.ts");
/* harmony import */ var _utils_storage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils/storage */ "./src/utils/storage.ts");
/* harmony import */ var _components_NavBar__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../components/NavBar */ "./src/components/NavBar/index.tsx");
/* harmony import */ var _components_ModuleSelector__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../components/ModuleSelector */ "./src/components/ModuleSelector/index.tsx");
/* harmony import */ var _types_resume__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../types/resume */ "./src/types/resume.ts");
/* harmony import */ var _components_ModuleEditor_JobIntentionEditor__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../components/ModuleEditor/JobIntentionEditor */ "./src/components/ModuleEditor/JobIntentionEditor.tsx");
/* harmony import */ var _components_ModuleEditor_EducationEditor__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../components/ModuleEditor/EducationEditor */ "./src/components/ModuleEditor/EducationEditor.tsx");
/* harmony import */ var _components_ModuleEditor_CampusExperienceEditor__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/ModuleEditor/CampusExperienceEditor */ "./src/components/ModuleEditor/CampusExperienceEditor.tsx");
/* harmony import */ var _components_ModuleEditor_InternshipEditor__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../components/ModuleEditor/InternshipEditor */ "./src/components/ModuleEditor/InternshipEditor.tsx");
/* harmony import */ var _components_ModuleEditor_WorkExperienceEditor__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/ModuleEditor/WorkExperienceEditor */ "./src/components/ModuleEditor/WorkExperienceEditor.tsx");
/* harmony import */ var _components_ModuleEditor_ProjectExperienceEditor__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../components/ModuleEditor/ProjectExperienceEditor */ "./src/components/ModuleEditor/ProjectExperienceEditor.tsx");
/* harmony import */ var _components_ModuleEditor_SkillsEditor__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../components/ModuleEditor/SkillsEditor */ "./src/components/ModuleEditor/SkillsEditor.tsx");
/* harmony import */ var _components_ModuleEditor_AwardsEditor__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../components/ModuleEditor/AwardsEditor */ "./src/components/ModuleEditor/AwardsEditor.tsx");
/* harmony import */ var _components_ModuleEditor_HobbiesEditor__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../components/ModuleEditor/HobbiesEditor */ "./src/components/ModuleEditor/HobbiesEditor.tsx");
/* harmony import */ var _components_ModuleEditor_SelfEvaluationEditor__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../components/ModuleEditor/SelfEvaluationEditor */ "./src/components/ModuleEditor/SelfEvaluationEditor.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__);

























var emptyBasicInfo = {
  name: '',
  gender: '男',
  age: 0,
  phone: '',
  email: '',
  location: '',
  photoUrl: ''
};
var EDITOR_MAP = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__["default"])({}, _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.JobIntention, _components_ModuleEditor_JobIntentionEditor__WEBPACK_IMPORTED_MODULE_7__["default"]), _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.Education, _components_ModuleEditor_EducationEditor__WEBPACK_IMPORTED_MODULE_8__["default"]), _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.CampusExperience, _components_ModuleEditor_CampusExperienceEditor__WEBPACK_IMPORTED_MODULE_9__["default"]), _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.Internship, _components_ModuleEditor_InternshipEditor__WEBPACK_IMPORTED_MODULE_10__["default"]), _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.WorkExperience, _components_ModuleEditor_WorkExperienceEditor__WEBPACK_IMPORTED_MODULE_11__["default"]), _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.ProjectExperience, _components_ModuleEditor_ProjectExperienceEditor__WEBPACK_IMPORTED_MODULE_12__["default"]), _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.Skills, _components_ModuleEditor_SkillsEditor__WEBPACK_IMPORTED_MODULE_13__["default"]), _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.Awards, _components_ModuleEditor_AwardsEditor__WEBPACK_IMPORTED_MODULE_14__["default"]), _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.Hobbies, _components_ModuleEditor_HobbiesEditor__WEBPACK_IMPORTED_MODULE_15__["default"]), _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.SelfEvaluation, _components_ModuleEditor_SelfEvaluationEditor__WEBPACK_IMPORTED_MODULE_16__["default"]);
function EditorPage() {
  var router = (0,_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__.useRouter)();
  var _router$params = router.params,
    templateId = _router$params.templateId,
    id = _router$params.id;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)({
      title: '我的简历',
      templateId: templateId || 'default',
      basicInfo: (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])({}, emptyBasicInfo),
      modules: [],
      status: 'draft'
    }),
    _useState2 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_20__["default"])(_useState, 2),
    resume = _useState2[0],
    setResume = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState4 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_20__["default"])(_useState3, 2),
    showModuleSelector = _useState4[0],
    setShowModuleSelector = _useState4[1];

  // Load existing resume or draft
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    if (id) {
      (0,_services_cloud__WEBPACK_IMPORTED_MODULE_2__.getResume)(id).then(function (res) {
        if (res.code === 0 && res.data) setResume(res.data);
      });
    } else {
      var draft = (0,_utils_storage__WEBPACK_IMPORTED_MODULE_3__.getLocalDraft)();
      if (draft) {
        try {
          setResume(draft);
        } catch (e) {}
      }
    }
  }, []);

  // Auto-save draft
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    var timer = setTimeout(function () {
      return (0,_utils_storage__WEBPACK_IMPORTED_MODULE_3__.saveLocalDraft)(resume);
    }, 2000);
    return function () {
      return clearTimeout(timer);
    };
  }, [resume]);
  var updateBasicInfo = function updateBasicInfo(field, value) {
    setResume(function (prev) {
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])({}, prev), {}, {
        basicInfo: (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])({}, prev.basicInfo), {}, (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_18__["default"])({}, field, value))
      });
    });
  };
  var addModule = function addModule(type) {
    var meta = _types_resume__WEBPACK_IMPORTED_MODULE_6__.MODULE_META[type];
    var newModule = {
      type: type,
      title: meta.label,
      order: resume.modules.length,
      fields: type === _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.SelfEvaluation || type === _types_resume__WEBPACK_IMPORTED_MODULE_6__.ModuleType.JobIntention ? {} : []
    };
    setResume(function (prev) {
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])({}, prev), {}, {
        modules: [].concat((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_21__["default"])(prev.modules), [newModule])
      });
    });
    setShowModuleSelector(false);
  };
  var removeModule = function removeModule(idx) {
    setResume(function (prev) {
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])({}, prev), {}, {
        modules: prev.modules.filter(function (_, i) {
          return i !== idx;
        }).map(function (m, i) {
          return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])({}, m), {}, {
            order: i
          });
        })
      });
    });
  };
  var updateModuleFields = function updateModuleFields(idx, fields) {
    setResume(function (prev) {
      var modules = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_21__["default"])(prev.modules);
      modules[idx] = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])({}, modules[idx]), {}, {
        fields: fields
      });
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])({}, prev), {}, {
        modules: modules
      });
    });
  };
  var moveModule = function moveModule(idx, direction) {
    if (direction === 'up' && idx === 0) return;
    if (direction === 'down' && idx === resume.modules.length - 1) return;
    var target = direction === 'up' ? idx - 1 : idx + 1;
    setResume(function (prev) {
      var modules = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_21__["default"])(prev.modules);
      var _ref = [modules[target], modules[idx]];
      modules[idx] = _ref[0];
      modules[target] = _ref[1];
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])({}, prev), {}, {
        modules: modules.map(function (m, i) {
          return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])({}, m), {}, {
            order: i
          });
        })
      });
    });
  };
  var handleSave = /*#__PURE__*/function () {
    var _ref2 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_22__["default"])(/*#__PURE__*/(0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_23__["default"])().m(function _callee() {
      var res, _t;
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_23__["default"])().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showLoading({
              title: '保存中...'
            });
            _context.p = 1;
            _context.n = 2;
            return (0,_services_cloud__WEBPACK_IMPORTED_MODULE_2__.saveResume)(resume);
          case 2:
            res = _context.v;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
            if (res.code === 0) {
              (0,_utils_storage__WEBPACK_IMPORTED_MODULE_3__.clearLocalDraft)();
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
                title: '保存成功',
                icon: 'success'
              });
            } else {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
                title: res.message || '保存失败',
                icon: 'none'
              });
            }
            _context.n = 4;
            break;
          case 3:
            _context.p = 3;
            _t = _context.v;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
              title: '保存失败，请稍后重试',
              icon: 'none'
            });
          case 4:
            return _context.a(2);
        }
      }, _callee, null, [[1, 3]]);
    }));
    return function handleSave() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handlePreview = function handlePreview() {
    (0,_utils_storage__WEBPACK_IMPORTED_MODULE_3__.saveLocalDraft)(resume);
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().navigateTo({
      url: '/pages/preview/index'
    });
  };
  var handlePickPhoto = function handlePickPhoto() {
    _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().navigateTo({
      url: '/pages/photo/index'
    });
  };
  var sortedModules = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_21__["default"])(resume.modules).sort(function (a, b) {
    return a.order - b.order;
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
    className: "min-h-screen bg-gray-100 pb-24",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_NavBar__WEBPACK_IMPORTED_MODULE_4__["default"], {
      title: "\u7F16\u8F91\u7B80\u5386",
      rightText: "\u9884\u89C8",
      onRightClick: handlePreview
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
      className: "p-3",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
        className: "bg-white rounded-lg p-4 mb-3",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Input, {
          className: "text-lg font-bold text-center",
          value: resume.title,
          placeholder: "\u7B80\u5386\u6807\u9898",
          onInput: function onInput(e) {
            return setResume(function (prev) {
              return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_19__["default"])({}, prev), {}, {
                title: e.detail.value
              });
            });
          }
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
        className: "bg-white rounded-lg mb-3 overflow-hidden",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Text, {
          className: "block px-4 py-3 font-medium bg-gray-50",
          children: "\u57FA\u672C\u4FE1\u606F"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
          className: "flex justify-center py-4",
          onClick: handlePickPhoto,
          children: resume.basicInfo.photoUrl ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Image, {
            src: resume.basicInfo.photoUrl,
            className: "w-20 h-24 rounded",
            mode: "aspectFill"
          }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
            className: "w-20 h-24 border-2 border-dashed border-gray-300 rounded flex items-center justify-center",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Text, {
              className: "text-gray-400 text-xs",
              children: "\u6DFB\u52A0\u8BC1\u4EF6\u7167"
            })
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
          className: "border-b",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Input, {
            className: "px-4 py-3 text-sm",
            placeholder: "\u59D3\u540D *",
            value: resume.basicInfo.name,
            onInput: function onInput(e) {
              return updateBasicInfo('name', e.detail.value);
            }
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
          className: "flex border-b",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
            className: "flex-1 px-4 py-3",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Text, {
              className: "text-sm text-gray-500",
              children: "\u6027\u522B *"
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
            className: "flex items-center pr-4 gap-4",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
              className: "flex items-center",
              onClick: function onClick() {
                return updateBasicInfo('gender', '男');
              },
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
                className: "w-4 h-4 rounded-full border-2 mr-1 ".concat(resume.basicInfo.gender === '男' ? 'border-blue-500 bg-blue-500' : 'border-gray-300')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Text, {
                className: "text-sm",
                children: "\u7537"
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
              className: "flex items-center",
              onClick: function onClick() {
                return updateBasicInfo('gender', '女');
              },
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
                className: "w-4 h-4 rounded-full border-2 mr-1 ".concat(resume.basicInfo.gender === '女' ? 'border-blue-500 bg-blue-500' : 'border-gray-300')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Text, {
                className: "text-sm",
                children: "\u5973"
              })]
            })]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
          className: "border-b",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Input, {
            className: "px-4 py-3 text-sm",
            placeholder: "\u5E74\u9F84 *",
            type: "number",
            value: String(resume.basicInfo.age || ''),
            onInput: function onInput(e) {
              return updateBasicInfo('age', parseInt(e.detail.value) || 0);
            }
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
          className: "border-b",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Input, {
            className: "px-4 py-3 text-sm",
            placeholder: "\u8054\u7CFB\u65B9\u5F0F *",
            type: "phone",
            value: resume.basicInfo.phone,
            onInput: function onInput(e) {
              return updateBasicInfo('phone', e.detail.value);
            }
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
          className: "border-b",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Input, {
            className: "px-4 py-3 text-sm",
            placeholder: "\u90AE\u7BB1 *",
            value: resume.basicInfo.email,
            onInput: function onInput(e) {
              return updateBasicInfo('email', e.detail.value);
            }
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Input, {
            className: "px-4 py-3 text-sm",
            placeholder: "\u73B0\u5C45\u57CE\u5E02\uFF08\u9009\u586B\uFF09",
            value: resume.basicInfo.location || '',
            onInput: function onInput(e) {
              return updateBasicInfo('location', e.detail.value);
            }
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
        className: "mb-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
          className: "flex items-center justify-between px-1 mb-2",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Text, {
            className: "font-medium",
            children: "\u6A21\u5757\u7BA1\u7406"
          })
        }), sortedModules.map(function (mod, idx) {
          var EditorComponent = EDITOR_MAP[mod.type];
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
            className: "bg-white rounded-lg mb-3 overflow-hidden",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
              className: "flex items-center justify-between px-4 py-2 bg-gray-50",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Text, {
                className: "text-sm font-medium",
                children: mod.title
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
                className: "flex gap-2",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Text, {
                  className: "text-xs text-gray-400 px-1",
                  onClick: function onClick() {
                    return moveModule(idx, 'up');
                  },
                  children: "\u2191"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Text, {
                  className: "text-xs text-gray-400 px-1",
                  onClick: function onClick() {
                    return moveModule(idx, 'down');
                  },
                  children: "\u2193"
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Text, {
                  className: "text-xs text-red-400 px-1",
                  onClick: function onClick() {
                    return removeModule(idx);
                  },
                  children: "\xD7"
                })]
              })]
            }), EditorComponent && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(EditorComponent, {
              value: mod.fields,
              onChange: function onChange(fields) {
                return updateModuleFields(idx, fields);
              }
            })]
          }, "".concat(mod.type, "-").concat(idx));
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
        className: "py-3 border-2 border-dashed border-blue-300 rounded-lg text-center",
        onClick: function onClick() {
          return setShowModuleSelector(true);
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Text, {
          className: "text-blue-500",
          children: "+ \u6DFB\u52A0\u6A21\u5757"
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.View, {
      className: "fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex gap-3",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Button, {
        className: "flex-1 bg-white border border-blue-500 text-blue-500 rounded-full py-2",
        onClick: handleSave,
        children: "\u4FDD\u5B58\u8349\u7A3F"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_24__.Button, {
        className: "flex-1 bg-blue-500 text-white rounded-full py-2",
        onClick: handlePreview,
        children: "\u9884\u89C8\u7B80\u5386"
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_ModuleSelector__WEBPACK_IMPORTED_MODULE_5__["default"], {
      visible: showModuleSelector,
      existingTypes: resume.modules.map(function (m) {
        return m.type;
      }),
      onSelect: addModule,
      onClose: function onClose() {
        return setShowModuleSelector(false);
      }
    })]
  });
}

/***/ }),

/***/ "./src/components/AIOptimizeButton/index.tsx":
/*!***************************************************!*\
  !*** ./src/components/AIOptimizeButton/index.tsx ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ AIOptimizeButton; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _services_cloud__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services/cloud */ "./src/services/cloud.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);






function AIOptimizeButton(_ref) {
  var text = _ref.text,
    moduleType = _ref.moduleType,
    fieldName = _ref.fieldName,
    onOptimized = _ref.onOptimized;
  var handleAI = /*#__PURE__*/function () {
    var _ref2 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_3__["default"])(/*#__PURE__*/(0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_4__["default"])().m(function _callee() {
      var res, _t;
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_4__["default"])().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            if (!(!text || !text.trim())) {
              _context.n = 1;
              break;
            }
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
              title: '请先输入内容',
              icon: 'none'
            });
            return _context.a(2);
          case 1:
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showLoading({
              title: 'AI 优化中...'
            });
            _context.p = 2;
            _context.n = 3;
            return (0,_services_cloud__WEBPACK_IMPORTED_MODULE_1__.aiOptimize)({
              text: text,
              moduleType: moduleType,
              fieldName: fieldName
            });
          case 3:
            res = _context.v;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
            if (res.code === 0 && res.data) {
              onOptimized(res.data);
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
                title: '优化完成',
                icon: 'success'
              });
            } else {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
                title: '优化失败，请重试',
                icon: 'none'
              });
            }
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
              title: 'AI 服务暂不可用',
              icon: 'none'
            });
          case 5:
            return _context.a(2);
        }
      }, _callee, null, [[2, 4]]);
    }));
    return function handleAI() {
      return _ref2.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
    className: "ml-2 px-2 py-1 bg-purple-50 rounded",
    onClick: handleAI,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
      className: "text-xs text-purple-500",
      children: "AI\u4F18\u5316"
    })
  });
}

/***/ }),

/***/ "./src/components/ModuleEditor/AwardsEditor.tsx":
/*!******************************************************!*\
  !*** ./src/components/ModuleEditor/AwardsEditor.tsx ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ AwardsEditor; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);





function AwardsEditor(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange;
  var items = value || [];
  var add = function add() {
    return onChange([].concat((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(items), [{
      name: '',
      date: '',
      issuer: ''
    }]));
  };
  var update = function update(idx, field, val) {
    var next = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(items);
    next[idx] = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])({}, next[idx]), {}, (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, field, val));
    onChange(next);
  };
  var remove = function remove(idx) {
    return onChange(items.filter(function (_, i) {
      return i !== idx;
    }));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "p-4",
    children: [items.map(function (item, idx) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "mb-3 p-3 bg-gray-50 rounded",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "flex justify-between mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-sm font-medium",
            children: ["\u5956\u9879 ", idx + 1]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-xs text-red-400",
            onClick: function onClick() {
              return remove(idx);
            },
            children: "\u5220\u9664"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u5956\u9879/\u8BC1\u4E66\u540D\u79F0",
          value: item.name,
          onInput: function onInput(e) {
            return update(idx, 'name', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u83B7\u5F97\u65F6\u95F4",
          value: item.date,
          onInput: function onInput(e) {
            return update(idx, 'date', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
          className: "border-b py-2 text-sm",
          placeholder: "\u9881\u53D1\u673A\u6784",
          value: item.issuer,
          onInput: function onInput(e) {
            return update(idx, 'issuer', e.detail.value);
          }
        })]
      }, idx);
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "py-3 border border-dashed rounded text-center",
      onClick: add,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-blue-500 text-sm",
        children: "+ \u6DFB\u52A0\u5956\u9879"
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/ModuleEditor/CampusExperienceEditor.tsx":
/*!****************************************************************!*\
  !*** ./src/components/ModuleEditor/CampusExperienceEditor.tsx ***!
  \****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ CampusExperienceEditor; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _AIOptimizeButton__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../AIOptimizeButton */ "./src/components/AIOptimizeButton/index.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);






function CampusExperienceEditor(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange;
  var items = value || [];
  var add = function add() {
    return onChange([].concat((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(items), [{
      org: '',
      role: '',
      startDate: '',
      endDate: '',
      description: ''
    }]));
  };
  var update = function update(idx, field, val) {
    var next = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(items);
    next[idx] = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, next[idx]), {}, (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, field, val));
    onChange(next);
  };
  var remove = function remove(idx) {
    return onChange(items.filter(function (_, i) {
      return i !== idx;
    }));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
    className: "p-4",
    children: [items.map(function (item, idx) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "mb-4 p-3 bg-gray-50 rounded",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex justify-between mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-sm font-medium",
            children: ["\u5728\u6821\u7ECF\u5386 ", idx + 1]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-xs text-red-400",
            onClick: function onClick() {
              return remove(idx);
            },
            children: "\u5220\u9664"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u7EC4\u7EC7/\u793E\u56E2\u540D\u79F0",
          value: item.org,
          onInput: function onInput(e) {
            return update(idx, 'org', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u62C5\u4EFB\u804C\u52A1",
          value: item.role,
          onInput: function onInput(e) {
            return update(idx, 'role', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex gap-3 mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
            className: "flex-1 border-b py-2 text-sm",
            placeholder: "\u5F00\u59CB\u65E5\u671F",
            value: item.startDate,
            onInput: function onInput(e) {
              return update(idx, 'startDate', e.detail.value);
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
            className: "flex-1 border-b py-2 text-sm",
            placeholder: "\u7ED3\u675F\u65E5\u671F",
            value: item.endDate,
            onInput: function onInput(e) {
              return update(idx, 'endDate', e.detail.value);
            }
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex items-center justify-between mb-1",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-xs text-gray-500",
            children: "\u7ECF\u5386\u63CF\u8FF0"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_AIOptimizeButton__WEBPACK_IMPORTED_MODULE_0__["default"], {
            text: item.description,
            moduleType: "campusExperience",
            fieldName: "description",
            onOptimized: function onOptimized(v) {
              return update(idx, 'description', v);
            }
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Textarea, {
          className: "w-full h-24 p-2 bg-white rounded text-sm mt-1",
          placeholder: "\u63CF\u8FF0\u5728\u6821\u7ECF\u5386",
          value: item.description,
          onInput: function onInput(e) {
            return update(idx, 'description', e.detail.value);
          }
        })]
      }, idx);
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "py-3 border border-dashed rounded text-center",
      onClick: add,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
        className: "text-blue-500 text-sm",
        children: "+ \u6DFB\u52A0\u5728\u6821\u7ECF\u5386"
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/ModuleEditor/EducationEditor.tsx":
/*!*********************************************************!*\
  !*** ./src/components/ModuleEditor/EducationEditor.tsx ***!
  \*********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ EducationEditor; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);





function EducationEditor(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange;
  var items = value || [];
  var add = function add() {
    return onChange([].concat((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(items), [{
      school: '',
      major: '',
      degree: '',
      startDate: '',
      endDate: '',
      gpa: ''
    }]));
  };
  var update = function update(idx, field, val) {
    var next = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(items);
    next[idx] = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])({}, next[idx]), {}, (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, field, val));
    onChange(next);
  };
  var remove = function remove(idx) {
    return onChange(items.filter(function (_, i) {
      return i !== idx;
    }));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "p-4",
    children: [items.map(function (item, idx) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "mb-4 p-3 bg-gray-50 rounded",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "flex justify-between mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-sm font-medium",
            children: ["\u6559\u80B2\u7ECF\u5386 ", idx + 1]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-xs text-red-400",
            onClick: function onClick() {
              return remove(idx);
            },
            children: "\u5220\u9664"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u5B66\u6821\u540D\u79F0",
          value: item.school,
          onInput: function onInput(e) {
            return update(idx, 'school', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u5B66\u5386\uFF08\u5982\uFF1A\u672C\u79D1\uFF09",
          value: item.degree,
          onInput: function onInput(e) {
            return update(idx, 'degree', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u4E13\u4E1A",
          value: item.major,
          onInput: function onInput(e) {
            return update(idx, 'major', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "flex gap-3",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
            className: "flex-1 border-b py-2 text-sm",
            placeholder: "\u5F00\u59CB\u65E5\u671F",
            value: item.startDate,
            onInput: function onInput(e) {
              return update(idx, 'startDate', e.detail.value);
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
            className: "flex-1 border-b py-2 text-sm",
            placeholder: "\u7ED3\u675F\u65E5\u671F",
            value: item.endDate,
            onInput: function onInput(e) {
              return update(idx, 'endDate', e.detail.value);
            }
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
          className: "border-b py-2 text-sm mt-2",
          placeholder: "GPA\uFF08\u9009\u586B\uFF09",
          value: item.gpa || '',
          onInput: function onInput(e) {
            return update(idx, 'gpa', e.detail.value);
          }
        })]
      }, idx);
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "py-3 border border-dashed rounded text-center",
      onClick: add,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-blue-500 text-sm",
        children: "+ \u6DFB\u52A0\u6559\u80B2\u7ECF\u5386"
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/ModuleEditor/HobbiesEditor.tsx":
/*!*******************************************************!*\
  !*** ./src/components/ModuleEditor/HobbiesEditor.tsx ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ HobbiesEditor; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);





function HobbiesEditor(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange;
  var items = value || [];
  var add = function add() {
    return onChange([].concat((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(items), [{
      name: '',
      description: ''
    }]));
  };
  var update = function update(idx, field, val) {
    var next = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(items);
    next[idx] = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])({}, next[idx]), {}, (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, field, val));
    onChange(next);
  };
  var remove = function remove(idx) {
    return onChange(items.filter(function (_, i) {
      return i !== idx;
    }));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "p-4",
    children: [items.map(function (item, idx) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "mb-3 p-3 bg-gray-50 rounded",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "flex justify-between mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-sm font-medium",
            children: ["\u5174\u8DA3 ", idx + 1]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-xs text-red-400",
            onClick: function onClick() {
              return remove(idx);
            },
            children: "\u5220\u9664"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u5174\u8DA3\u540D\u79F0",
          value: item.name,
          onInput: function onInput(e) {
            return update(idx, 'name', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
          className: "border-b py-2 text-sm",
          placeholder: "\u63CF\u8FF0\uFF08\u9009\u586B\uFF09",
          value: item.description || '',
          onInput: function onInput(e) {
            return update(idx, 'description', e.detail.value);
          }
        })]
      }, idx);
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "py-3 border border-dashed rounded text-center",
      onClick: add,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-blue-500 text-sm",
        children: "+ \u6DFB\u52A0\u5174\u8DA3\u7231\u597D"
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/ModuleEditor/InternshipEditor.tsx":
/*!**********************************************************!*\
  !*** ./src/components/ModuleEditor/InternshipEditor.tsx ***!
  \**********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ InternshipEditor; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _AIOptimizeButton__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../AIOptimizeButton */ "./src/components/AIOptimizeButton/index.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);






function InternshipEditor(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange;
  var items = value || [];
  var add = function add() {
    return onChange([].concat((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(items), [{
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: ''
    }]));
  };
  var update = function update(idx, field, val) {
    var next = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(items);
    next[idx] = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, next[idx]), {}, (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, field, val));
    onChange(next);
  };
  var remove = function remove(idx) {
    return onChange(items.filter(function (_, i) {
      return i !== idx;
    }));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
    className: "p-4",
    children: [items.map(function (item, idx) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "mb-4 p-3 bg-gray-50 rounded",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex justify-between mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-sm font-medium",
            children: ["\u5B9E\u4E60\u7ECF\u5386 ", idx + 1]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-xs text-red-400",
            onClick: function onClick() {
              return remove(idx);
            },
            children: "\u5220\u9664"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u516C\u53F8\u540D\u79F0",
          value: item.company,
          onInput: function onInput(e) {
            return update(idx, 'company', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u5B9E\u4E60\u804C\u4F4D",
          value: item.position,
          onInput: function onInput(e) {
            return update(idx, 'position', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex gap-3 mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
            className: "flex-1 border-b py-2 text-sm",
            placeholder: "\u5F00\u59CB\u65E5\u671F",
            value: item.startDate,
            onInput: function onInput(e) {
              return update(idx, 'startDate', e.detail.value);
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
            className: "flex-1 border-b py-2 text-sm",
            placeholder: "\u7ED3\u675F\u65E5\u671F",
            value: item.endDate,
            onInput: function onInput(e) {
              return update(idx, 'endDate', e.detail.value);
            }
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex items-center justify-between mb-1",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-xs text-gray-500",
            children: "\u5B9E\u4E60\u63CF\u8FF0"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_AIOptimizeButton__WEBPACK_IMPORTED_MODULE_0__["default"], {
            text: item.description,
            moduleType: "internship",
            fieldName: "description",
            onOptimized: function onOptimized(v) {
              return update(idx, 'description', v);
            }
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Textarea, {
          className: "w-full h-24 p-2 bg-white rounded text-sm mt-1",
          placeholder: "\u63CF\u8FF0\u5B9E\u4E60\u5185\u5BB9\u548C\u6536\u83B7",
          value: item.description,
          onInput: function onInput(e) {
            return update(idx, 'description', e.detail.value);
          }
        })]
      }, idx);
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "py-3 border border-dashed rounded text-center",
      onClick: add,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
        className: "text-blue-500 text-sm",
        children: "+ \u6DFB\u52A0\u5B9E\u4E60\u7ECF\u5386"
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/ModuleEditor/JobIntentionEditor.tsx":
/*!************************************************************!*\
  !*** ./src/components/ModuleEditor/JobIntentionEditor.tsx ***!
  \************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ JobIntentionEditor; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);




function JobIntentionEditor(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange;
  var set = function set(k, v) {
    return onChange((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_1__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_1__["default"])({}, value), {}, (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_2__["default"])({}, k, v)));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "p-4",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Input, {
      className: "border-b py-2 text-sm mb-2",
      placeholder: "\u671F\u671B\u804C\u4F4D",
      value: value.position || '',
      onInput: function onInput(e) {
        return set('position', e.detail.value);
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Input, {
      className: "border-b py-2 text-sm mb-2",
      placeholder: "\u5DE5\u4F5C\u57CE\u5E02",
      value: value.city || '',
      onInput: function onInput(e) {
        return set('city', e.detail.value);
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Input, {
      className: "border-b py-2 text-sm mb-2",
      placeholder: "\u671F\u671B\u85AA\u8D44\uFF08\u5982\uFF1A10K-15K\uFF09",
      value: value.salary || '',
      onInput: function onInput(e) {
        return set('salary', e.detail.value);
      }
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Input, {
      className: "border-b py-2 text-sm mb-2",
      placeholder: "\u5DE5\u4F5C\u6027\u8D28\uFF08\u5982\uFF1A\u5168\u804C/\u5B9E\u4E60\uFF09",
      value: value.jobType || '',
      onInput: function onInput(e) {
        return set('jobType', e.detail.value);
      }
    })]
  });
}

/***/ }),

/***/ "./src/components/ModuleEditor/ProjectExperienceEditor.tsx":
/*!*****************************************************************!*\
  !*** ./src/components/ModuleEditor/ProjectExperienceEditor.tsx ***!
  \*****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ ProjectExperienceEditor; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _AIOptimizeButton__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../AIOptimizeButton */ "./src/components/AIOptimizeButton/index.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);






function ProjectExperienceEditor(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange;
  var items = value || [];
  var add = function add() {
    return onChange([].concat((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(items), [{
      name: '',
      role: '',
      startDate: '',
      endDate: '',
      description: '',
      techStack: ''
    }]));
  };
  var update = function update(idx, field, val) {
    var next = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(items);
    next[idx] = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, next[idx]), {}, (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, field, val));
    onChange(next);
  };
  var remove = function remove(idx) {
    return onChange(items.filter(function (_, i) {
      return i !== idx;
    }));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
    className: "p-4",
    children: [items.map(function (item, idx) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "mb-4 p-3 bg-gray-50 rounded",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex justify-between mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-sm font-medium",
            children: ["\u9879\u76EE\u7ECF\u5386 ", idx + 1]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-xs text-red-400",
            onClick: function onClick() {
              return remove(idx);
            },
            children: "\u5220\u9664"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u9879\u76EE\u540D\u79F0",
          value: item.name,
          onInput: function onInput(e) {
            return update(idx, 'name', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u62C5\u4EFB\u89D2\u8272",
          value: item.role,
          onInput: function onInput(e) {
            return update(idx, 'role', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex gap-3 mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
            className: "flex-1 border-b py-2 text-sm",
            placeholder: "\u5F00\u59CB\u65E5\u671F",
            value: item.startDate,
            onInput: function onInput(e) {
              return update(idx, 'startDate', e.detail.value);
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
            className: "flex-1 border-b py-2 text-sm",
            placeholder: "\u7ED3\u675F\u65E5\u671F",
            value: item.endDate,
            onInput: function onInput(e) {
              return update(idx, 'endDate', e.detail.value);
            }
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u6280\u672F\u6808\uFF08\u5982\uFF1AReact, Node.js\uFF09",
          value: item.techStack,
          onInput: function onInput(e) {
            return update(idx, 'techStack', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex items-center justify-between mb-1",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-xs text-gray-500",
            children: "\u9879\u76EE\u63CF\u8FF0"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_AIOptimizeButton__WEBPACK_IMPORTED_MODULE_0__["default"], {
            text: item.description,
            moduleType: "projectExperience",
            fieldName: "description",
            onOptimized: function onOptimized(v) {
              return update(idx, 'description', v);
            }
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Textarea, {
          className: "w-full h-24 p-2 bg-white rounded text-sm mt-1",
          placeholder: "\u63CF\u8FF0\u9879\u76EE\u5185\u5BB9\u3001\u6280\u672F\u4EAE\u70B9\u548C\u4F60\u7684\u8D21\u732E",
          value: item.description,
          onInput: function onInput(e) {
            return update(idx, 'description', e.detail.value);
          }
        })]
      }, idx);
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "py-3 border border-dashed rounded text-center",
      onClick: add,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
        className: "text-blue-500 text-sm",
        children: "+ \u6DFB\u52A0\u9879\u76EE\u7ECF\u5386"
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/ModuleEditor/SelfEvaluationEditor.tsx":
/*!**************************************************************!*\
  !*** ./src/components/ModuleEditor/SelfEvaluationEditor.tsx ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ SelfEvaluationEditor; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _AIOptimizeButton__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../AIOptimizeButton */ "./src/components/AIOptimizeButton/index.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);




function SelfEvaluationEditor(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange;
  var content = (value === null || value === void 0 ? void 0 : value.content) || '';
  var setContent = function setContent(v) {
    return onChange((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])({}, value), {}, {
      content: v
    }));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "p-4",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "flex items-center justify-between mb-2",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
        className: "text-sm font-medium",
        children: "\u81EA\u6211\u8BC4\u4EF7"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_AIOptimizeButton__WEBPACK_IMPORTED_MODULE_0__["default"], {
        text: content,
        moduleType: "selfEvaluation",
        fieldName: "content",
        onOptimized: setContent
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Textarea, {
      className: "w-full h-32 p-3 bg-gray-50 rounded text-sm",
      value: content,
      placeholder: "\u8BF7\u63CF\u8FF0\u4F60\u7684\u4E2A\u4EBA\u4F18\u52BF\u3001\u804C\u4E1A\u7D20\u517B\u7B49...",
      onInput: function onInput(e) {
        return setContent(e.detail.value);
      }
    })]
  });
}

/***/ }),

/***/ "./src/components/ModuleEditor/SkillsEditor.tsx":
/*!******************************************************!*\
  !*** ./src/components/ModuleEditor/SkillsEditor.tsx ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ SkillsEditor; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);





var LEVELS = ['入门', '熟练', '精通'];
function SkillsEditor(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange;
  var items = value || [];
  var add = function add() {
    return onChange([].concat((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(items), [{
      name: '',
      level: '熟练'
    }]));
  };
  var update = function update(idx, field, val) {
    var next = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_1__["default"])(items);
    next[idx] = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_2__["default"])({}, next[idx]), {}, (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, field, val));
    onChange(next);
  };
  var remove = function remove(idx) {
    return onChange(items.filter(function (_, i) {
      return i !== idx;
    }));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
    className: "p-4",
    children: [items.map(function (item, idx) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
        className: "mb-3 p-3 bg-gray-50 rounded",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "flex justify-between mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-sm font-medium",
            children: ["\u6280\u80FD ", idx + 1]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
            className: "text-xs text-red-400",
            onClick: function onClick() {
              return remove(idx);
            },
            children: "\u5220\u9664"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u6280\u80FD\u540D\u79F0",
          value: item.name,
          onInput: function onInput(e) {
            return update(idx, 'name', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
          className: "flex gap-2 mt-2",
          children: LEVELS.map(function (level) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
              className: "px-3 py-1 rounded text-xs ".concat(item.level === level ? 'bg-blue-500 text-white' : 'bg-white text-gray-500 border'),
              onClick: function onClick() {
                return update(idx, 'level', level);
              },
              children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
                children: level
              })
            }, level);
          })
        })]
      }, idx);
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.View, {
      className: "py-3 border border-dashed rounded text-center",
      onClick: add,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_4__.Text, {
        className: "text-blue-500 text-sm",
        children: "+ \u6DFB\u52A0\u6280\u80FD"
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/ModuleEditor/WorkExperienceEditor.tsx":
/*!**************************************************************!*\
  !*** ./src/components/ModuleEditor/WorkExperienceEditor.tsx ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ WorkExperienceEditor; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js */ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js */ "./node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _AIOptimizeButton__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../AIOptimizeButton */ "./src/components/AIOptimizeButton/index.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);






function WorkExperienceEditor(_ref) {
  var value = _ref.value,
    onChange = _ref.onChange;
  var items = value || [];
  var add = function add() {
    return onChange([].concat((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(items), [{
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: ''
    }]));
  };
  var update = function update(idx, field, val) {
    var next = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_toConsumableArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(items);
    next[idx] = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_objectSpread2_js__WEBPACK_IMPORTED_MODULE_3__["default"])({}, next[idx]), {}, (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_4__["default"])({}, field, val));
    onChange(next);
  };
  var remove = function remove(idx) {
    return onChange(items.filter(function (_, i) {
      return i !== idx;
    }));
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
    className: "p-4",
    children: [items.map(function (item, idx) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
        className: "mb-4 p-3 bg-gray-50 rounded",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex justify-between mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-sm font-medium",
            children: ["\u5DE5\u4F5C\u7ECF\u5386 ", idx + 1]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-xs text-red-400",
            onClick: function onClick() {
              return remove(idx);
            },
            children: "\u5220\u9664"
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u516C\u53F8\u540D\u79F0",
          value: item.company,
          onInput: function onInput(e) {
            return update(idx, 'company', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
          className: "border-b py-2 text-sm mb-2",
          placeholder: "\u804C\u4F4D",
          value: item.position,
          onInput: function onInput(e) {
            return update(idx, 'position', e.detail.value);
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex gap-3 mb-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
            className: "flex-1 border-b py-2 text-sm",
            placeholder: "\u5F00\u59CB\u65E5\u671F",
            value: item.startDate,
            onInput: function onInput(e) {
              return update(idx, 'startDate', e.detail.value);
            }
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Input, {
            className: "flex-1 border-b py-2 text-sm",
            placeholder: "\u7ED3\u675F\u65E5\u671F",
            value: item.endDate,
            onInput: function onInput(e) {
              return update(idx, 'endDate', e.detail.value);
            }
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
          className: "flex items-center justify-between mb-1",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
            className: "text-xs text-gray-500",
            children: "\u5DE5\u4F5C\u63CF\u8FF0"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_AIOptimizeButton__WEBPACK_IMPORTED_MODULE_0__["default"], {
            text: item.description,
            moduleType: "workExperience",
            fieldName: "description",
            onOptimized: function onOptimized(v) {
              return update(idx, 'description', v);
            }
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Textarea, {
          className: "w-full h-24 p-2 bg-white rounded text-sm mt-1",
          placeholder: "\u63CF\u8FF0\u5DE5\u4F5C\u5185\u5BB9\u548C\u6210\u679C",
          value: item.description,
          onInput: function onInput(e) {
            return update(idx, 'description', e.detail.value);
          }
        })]
      }, idx);
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.View, {
      className: "py-3 border border-dashed rounded text-center",
      onClick: add,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_5__.Text, {
        className: "text-blue-500 text-sm",
        children: "+ \u6DFB\u52A0\u5DE5\u4F5C\u7ECF\u5386"
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/ModuleSelector/index.tsx":
/*!*************************************************!*\
  !*** ./src/components/ModuleSelector/index.tsx ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ ModuleSelector; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _types_resume__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../types/resume */ "./src/types/resume.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);




function ModuleSelector(_ref) {
  var visible = _ref.visible,
    existingTypes = _ref.existingTypes,
    onSelect = _ref.onSelect,
    onClose = _ref.onClose;
  if (!visible) return null;
  var available = Object.entries(_types_resume__WEBPACK_IMPORTED_MODULE_0__.MODULE_META).filter(function (_ref2) {
    var _ref3 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_ref2, 1),
      type = _ref3[0];
    return !existingTypes.includes(type);
  });
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
    className: "fixed inset-0 z-50 bg-black/50",
    onClick: onClose,
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
      className: "absolute bottom-0 left-0 right-0 bg-white rounded-t-lg",
      onClick: function onClick(e) {
        return e.stopPropagation();
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
        className: "block text-center py-3 font-medium text-base",
        children: "\u6DFB\u52A0\u6A21\u5757"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.ScrollView, {
        className: "max-h-80 px-4 pb-4",
        children: [available.map(function (_ref4) {
          var _ref5 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_2__["default"])(_ref4, 2),
            type = _ref5[0],
            meta = _ref5[1];
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.View, {
            className: "flex items-center py-3 border-b",
            onClick: function onClick() {
              return onSelect(type);
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
              children: meta.label
            })
          }, type);
        }), available.length === 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_3__.Text, {
          className: "text-center text-gray-400 py-4 block",
          children: "\u6240\u6709\u6A21\u5757\u5DF2\u6DFB\u52A0"
        })]
      })]
    })
  });
}

/***/ }),

/***/ "./src/pages/editor/index.tsx":
/*!************************************!*\
  !*** ./src/pages/editor/index.tsx ***!
  \************************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_editor_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/editor/index!./index.tsx */ "./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/editor/index!./src/pages/editor/index.tsx");


var config = {"navigationStyle":"custom"};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_editor_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'pages/editor/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_editor_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ }),

/***/ "./src/types/resume.ts":
/*!*****************************!*\
  !*** ./src/types/resume.ts ***!
  \*****************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MODULE_META": function() { return /* binding */ MODULE_META; },
/* harmony export */   "ModuleType": function() { return /* binding */ ModuleType; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");

// 模块类型枚举
var ModuleType = /*#__PURE__*/function (ModuleType) {
  ModuleType["JobIntention"] = "jobIntention";
  ModuleType["Education"] = "education";
  ModuleType["CampusExperience"] = "campusExperience";
  ModuleType["Internship"] = "internship";
  ModuleType["WorkExperience"] = "workExperience";
  ModuleType["ProjectExperience"] = "projectExperience";
  ModuleType["Skills"] = "skills";
  ModuleType["Awards"] = "awards";
  ModuleType["Hobbies"] = "hobbies";
  ModuleType["SelfEvaluation"] = "selfEvaluation";
  return ModuleType;
}({});

// 模块元信息（用于 UI 展示和选择）
var MODULE_META = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__["default"])((0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__["default"])({}, ModuleType.JobIntention, {
  label: '求职意向',
  icon: 'target'
}), ModuleType.Education, {
  label: '教育经历',
  icon: 'education'
}), ModuleType.CampusExperience, {
  label: '在校经历',
  icon: 'school'
}), ModuleType.Internship, {
  label: '实习经历',
  icon: 'briefcase'
}), ModuleType.WorkExperience, {
  label: '工作经历',
  icon: 'work'
}), ModuleType.ProjectExperience, {
  label: '项目经历',
  icon: 'project'
}), ModuleType.Skills, {
  label: '技能特长',
  icon: 'skill'
}), ModuleType.Awards, {
  label: '奖项证书',
  icon: 'award'
}), ModuleType.Hobbies, {
  label: '兴趣爱好',
  icon: 'hobby'
}), ModuleType.SelfEvaluation, {
  label: '自我评价',
  icon: 'self'
});

// 基本信息

// 简历模块

// 简历

/***/ }),

/***/ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/esm/defineProperty.js ***!
  \*******************************************************************/
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _defineProperty; }
/* harmony export */ });
/* harmony import */ var _toPropertyKey_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./toPropertyKey.js */ "./node_modules/@babel/runtime/helpers/esm/toPropertyKey.js");

function _defineProperty(e, r, t) {
  return (r = (0,_toPropertyKey_js__WEBPACK_IMPORTED_MODULE_0__["default"])(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[r] = t, e;
}


/***/ }),

/***/ "./node_modules/@babel/runtime/helpers/esm/objectSpread2.js":
/*!******************************************************************!*\
  !*** ./node_modules/@babel/runtime/helpers/esm/objectSpread2.js ***!
  \******************************************************************/
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _objectSpread2; }
/* harmony export */ });
/* harmony import */ var _defineProperty_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./defineProperty.js */ "./node_modules/@babel/runtime/helpers/esm/defineProperty.js");

function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
      (0,_defineProperty_js__WEBPACK_IMPORTED_MODULE_0__["default"])(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/pages/editor/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map