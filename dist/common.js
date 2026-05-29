"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["common"],{

/***/ "./src/components/EmptyState/index.tsx":
/*!*********************************************!*\
  !*** ./src/components/EmptyState/index.tsx ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ EmptyState; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);


function EmptyState(_ref) {
  var icon = _ref.icon,
    text = _ref.text,
    actionText = _ref.actionText,
    onAction = _ref.onAction;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
    className: "flex flex-col items-center justify-center py-20",
    children: [icon && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Image, {
      src: icon,
      className: "w-24 h-24 mb-4"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
      className: "text-gray-400 mb-4",
      children: text
    }), actionText && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.View, {
      className: "px-6 py-2 bg-blue-500 text-white rounded-full",
      onClick: onAction,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_1__.Text, {
        children: actionText
      })
    })]
  });
}

/***/ }),

/***/ "./src/components/NavBar/index.tsx":
/*!*****************************************!*\
  !*** ./src/components/NavBar/index.tsx ***!
  \*****************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ NavBar; }
/* harmony export */ });
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);



function NavBar(_ref) {
  var title = _ref.title,
    _ref$showBack = _ref.showBack,
    showBack = _ref$showBack === void 0 ? true : _ref$showBack,
    rightText = _ref.rightText,
    onRightClick = _ref.onRightClick;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
    className: "flex items-center justify-between px-4 py-3 bg-white border-b",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "w-16",
      children: showBack && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
        className: "text-blue-500",
        onClick: function onClick() {
          return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().navigateBack();
        },
        children: "\u8FD4\u56DE"
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
      className: "text-lg font-semibold",
      children: title
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.View, {
      className: "w-16 text-right",
      children: rightText && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_2__.Text, {
        className: "text-blue-500",
        onClick: onRightClick,
        children: rightText
      })
    })]
  });
}

/***/ }),

/***/ "./src/services/cloud.ts":
/*!*******************************!*\
  !*** ./src/services/cloud.ts ***!
  \*******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "aiOptimize": function() { return /* binding */ aiOptimize; },
/* harmony export */   "deleteResume": function() { return /* binding */ deleteResume; },
/* harmony export */   "generatePDF": function() { return /* binding */ generatePDF; },
/* harmony export */   "getResume": function() { return /* binding */ getResume; },
/* harmony export */   "listResumes": function() { return /* binding */ listResumes; },
/* harmony export */   "listTemplates": function() { return /* binding */ listTemplates; },
/* harmony export */   "processPhoto": function() { return /* binding */ processPhoto; },
/* harmony export */   "saveResume": function() { return /* binding */ saveResume; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);



var callFunction = /*#__PURE__*/function () {
  var _ref = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_1__["default"])(/*#__PURE__*/(0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])().m(function _callee(name) {
    var data,
      res,
      _args = arguments,
      _t;
    return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_2__["default"])().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          data = _args.length > 1 && _args[1] !== undefined ? _args[1] : {};
          _context.p = 1;
          _context.n = 2;
          return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().cloud.callFunction({
            name: name,
            data: data
          });
        case 2:
          res = _context.v;
          return _context.a(2, res.result);
        case 3:
          _context.p = 3;
          _t = _context.v;
          return _context.a(2, {
            code: -1,
            message: '云函数调用失败'
          });
      }
    }, _callee, null, [[1, 3]]);
  }));
  return function callFunction(_x) {
    return _ref.apply(this, arguments);
  };
}();

// 简历 CRUD
var saveResume = function saveResume(resume) {
  return callFunction('resumeCRUD', {
    action: 'save',
    resume: resume
  });
};
var getResume = function getResume(id) {
  return callFunction('resumeCRUD', {
    action: 'get',
    id: id
  });
};
var listResumes = function listResumes() {
  return callFunction('resumeCRUD', {
    action: 'list'
  });
};
var deleteResume = function deleteResume(id) {
  return callFunction('resumeCRUD', {
    action: 'delete',
    id: id
  });
};

// AI 优化
var aiOptimize = function aiOptimize(params) {
  return callFunction('aiOptimize', params);
};

// PDF 生成
var generatePDF = function generatePDF(params) {
  return callFunction('generatePDF', params);
};

// 证件照
var processPhoto = function processPhoto(params) {
  return callFunction('processPhoto', params);
};

// 模板
var listTemplates = function listTemplates() {
  return callFunction('resumeCRUD', {
    action: 'listTemplates'
  });
};

/***/ }),

/***/ "./src/utils/storage.ts":
/*!******************************!*\
  !*** ./src/utils/storage.ts ***!
  \******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "clearLocalDraft": function() { return /* binding */ clearLocalDraft; },
/* harmony export */   "getLocalDraft": function() { return /* binding */ getLocalDraft; },
/* harmony export */   "saveLocalDraft": function() { return /* binding */ saveLocalDraft; }
/* harmony export */ });
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);

var RESUME_KEY = 'draft_resume';
var saveLocalDraft = function saveLocalDraft(resume) {
  _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().setStorageSync(RESUME_KEY, JSON.stringify(resume));
};
var getLocalDraft = function getLocalDraft() {
  try {
    var data = _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().getStorageSync(RESUME_KEY);
    return data ? JSON.parse(data) : null;
  } catch (_unused) {
    return null;
  }
};
var clearLocalDraft = function clearLocalDraft() {
  _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().removeStorageSync(RESUME_KEY);
};

/***/ })

}]);
//# sourceMappingURL=common.js.map