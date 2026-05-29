"use strict";
(wx["webpackJsonp"] = wx["webpackJsonp"] || []).push([["pages/photo/index"],{

/***/ "./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/photo/index!./src/pages/photo/index.tsx":
/*!****************************************************************************************************************!*\
  !*** ./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/photo/index!./src/pages/photo/index.tsx ***!
  \****************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ PhotoPage; }
/* harmony export */ });
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/regenerator.js */ "./node_modules/@babel/runtime/helpers/esm/regenerator.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ "./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/slicedToArray.js */ "./node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _tarojs_components__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @tarojs/components */ "./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/taro */ "webpack/container/remote/@tarojs/taro");
/* harmony import */ var _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_taro__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "webpack/container/remote/react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _services_cloud__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/cloud */ "./src/services/cloud.ts");
/* harmony import */ var _components_NavBar__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/NavBar */ "./src/components/NavBar/index.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "webpack/container/remote/react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);









var sizeOptions = [{
  key: 'one-inch',
  label: '一寸',
  desc: '295×413px'
}, {
  key: 'two-inch',
  label: '二寸',
  desc: '413×579px'
}];
var bgOptions = [{
  key: 'white',
  label: '白色',
  className: 'bg-white'
}, {
  key: 'blue',
  label: '蓝色',
  className: 'bg-blue-500'
}, {
  key: 'red',
  label: '红色',
  className: 'bg-red-500'
}];
function PhotoPage() {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState2 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState, 2),
    sourceFileID = _useState2[0],
    setSourceFileID = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState4 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState3, 2),
    sourceTempPath = _useState4[0],
    setSourceTempPath = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState6 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState5, 2),
    resultFileID = _useState6[0],
    setResultFileID = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('one-inch'),
    _useState8 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState7, 2),
    selectedSize = _useState8[0],
    setSelectedSize = _useState8[1];
  var _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)('white'),
    _useState0 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState9, 2),
    selectedBg = _useState0[0],
    setSelectedBg = _useState0[1];
  var _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState10 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_slicedToArray_js__WEBPACK_IMPORTED_MODULE_5__["default"])(_useState1, 2),
    processing = _useState10[0],
    setProcessing = _useState10[1];
  var uploadAndSet = /*#__PURE__*/function () {
    var _ref = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee(tempPath) {
      var uploadRes, _t;
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.p = 0;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showLoading({
              title: '上传中...'
            });
            _context.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().cloud.uploadFile({
              cloudPath: "photos/".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2), ".jpg"),
              filePath: tempPath
            });
          case 1:
            uploadRes = _context.v;
            setSourceFileID(uploadRes.fileID);
            setSourceTempPath(tempPath);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
            _context.n = 3;
            break;
          case 2:
            _context.p = 2;
            _t = _context.v;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
              title: '上传失败',
              icon: 'none'
            });
          case 3:
            return _context.a(2);
        }
      }, _callee, null, [[0, 2]]);
    }));
    return function uploadAndSet(_x) {
      return _ref.apply(this, arguments);
    };
  }();
  var handleChooseImage = /*#__PURE__*/function () {
    var _ref2 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee2() {
      var res;
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().chooseImage({
              count: 1,
              sizeType: ['original'],
              sourceType: ['album']
            });
          case 1:
            res = _context2.v;
            _context2.n = 2;
            return uploadAndSet(res.tempFilePaths[0]);
          case 2:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return function handleChooseImage() {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleTakePhoto = /*#__PURE__*/function () {
    var _ref3 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee3() {
      var res;
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().chooseImage({
              count: 1,
              sourceType: ['camera']
            });
          case 1:
            res = _context3.v;
            _context3.n = 2;
            return uploadAndSet(res.tempFilePaths[0]);
          case 2:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return function handleTakePhoto() {
      return _ref3.apply(this, arguments);
    };
  }();
  var handleProcess = /*#__PURE__*/function () {
    var _ref4 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee4() {
      var res, _t2;
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context4) {
        while (1) switch (_context4.p = _context4.n) {
          case 0:
            if (sourceFileID) {
              _context4.n = 1;
              break;
            }
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
              title: '请先选择照片',
              icon: 'none'
            });
            return _context4.a(2);
          case 1:
            setProcessing(true);
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showLoading({
              title: '正在生成证件照...'
            });
            _context4.p = 2;
            _context4.n = 3;
            return (0,_services_cloud__WEBPACK_IMPORTED_MODULE_2__.processPhoto)({
              fileID: sourceFileID,
              size: selectedSize,
              bgColor: selectedBg
            });
          case 3:
            res = _context4.v;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
            if (res.code === 0 && res.data) {
              setResultFileID(res.data.fileID);
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
                title: '生成成功',
                icon: 'success'
              });
            } else {
              _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
                title: res.message || '处理失败',
                icon: 'none'
              });
            }
            _context4.n = 5;
            break;
          case 4:
            _context4.p = 4;
            _t2 = _context4.v;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().hideLoading();
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
              title: '处理失败，请重试',
              icon: 'none'
            });
          case 5:
            _context4.p = 5;
            setProcessing(false);
            return _context4.f(5);
          case 6:
            return _context4.a(2);
        }
      }, _callee4, null, [[2, 4, 5, 6]]);
    }));
    return function handleProcess() {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleSave = /*#__PURE__*/function () {
    var _ref5 = (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/(0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().m(function _callee5() {
      var res, _t3;
      return (0,_Users_cxx_joo_projects_home_resume_app_node_modules_babel_runtime_helpers_esm_regenerator_js__WEBPACK_IMPORTED_MODULE_7__["default"])().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            if (resultFileID) {
              _context5.n = 1;
              break;
            }
            return _context5.a(2);
          case 1:
            _context5.p = 1;
            _context5.n = 2;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().cloud.downloadFile({
              fileID: resultFileID
            });
          case 2:
            res = _context5.v;
            _context5.n = 3;
            return _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().saveImageToPhotosAlbum({
              filePath: res.tempFilePath
            });
          case 3:
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
              title: '已保存到相册',
              icon: 'success'
            });
            _context5.n = 5;
            break;
          case 4:
            _context5.p = 4;
            _t3 = _context5.v;
            _tarojs_taro__WEBPACK_IMPORTED_MODULE_0___default().showToast({
              title: '保存失败',
              icon: 'none'
            });
          case 5:
            return _context5.a(2);
        }
      }, _callee5, null, [[1, 4]]);
    }));
    return function handleSave() {
      return _ref5.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
    className: "min-h-screen bg-gray-100",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components_NavBar__WEBPACK_IMPORTED_MODULE_3__["default"], {
      title: "\u8BC1\u4EF6\u7167\u5236\u4F5C"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
      className: "p-4",
      children: [!sourceTempPath ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "w-full h-48 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center bg-white mb-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "text-gray-400 mb-4",
          children: "\u8BF7\u9009\u62E9\u6216\u62CD\u6444\u7167\u7247"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex gap-4",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Button, {
            className: "bg-blue-500 text-white text-sm",
            onClick: handleChooseImage,
            children: "\u76F8\u518C\u9009\u53D6"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Button, {
            className: "bg-green-500 text-white text-sm",
            onClick: handleTakePhoto,
            children: "\u5728\u7EBF\u62CD\u6444"
          })]
        })]
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "mb-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Image, {
          src: sourceTempPath,
          className: "w-full h-48 rounded-lg",
          mode: "aspectFit"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex justify-center gap-4 mt-2",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-blue-500 text-sm",
            onClick: handleChooseImage,
            children: "\u91CD\u65B0\u9009\u62E9"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
            className: "text-blue-500 text-sm",
            onClick: handleTakePhoto,
            children: "\u91CD\u65B0\u62CD\u6444"
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "bg-white rounded-lg p-4 mb-3",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "font-medium mb-3 block",
          children: "\u9009\u62E9\u5C3A\u5BF8"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex gap-3",
          children: sizeOptions.map(function (opt) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "flex-1 py-3 rounded border text-center ".concat(selectedSize === opt.key ? 'border-blue-500 bg-blue-50' : 'border-gray-200'),
              onClick: function onClick() {
                return setSelectedSize(opt.key);
              },
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "font-medium block",
                children: opt.label
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-xs text-gray-400",
                children: opt.desc
              })]
            }, opt.key);
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        className: "bg-white rounded-lg p-4 mb-4",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
          className: "font-medium mb-3 block",
          children: "\u9009\u62E9\u5E95\u8272"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex gap-3",
          children: bgOptions.map(function (opt) {
            return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
              className: "flex-1 flex items-center gap-2 py-3 px-4 rounded border ".concat(selectedBg === opt.key ? 'border-blue-500' : 'border-gray-200'),
              onClick: function onClick() {
                return setSelectedBg(opt.key);
              },
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
                className: "w-6 h-6 rounded-full border ".concat(opt.className)
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Text, {
                className: "text-sm",
                children: opt.label
              })]
            }, opt.key);
          })
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Button, {
        className: "w-full bg-blue-500 text-white rounded-full py-2 mb-4",
        loading: processing,
        onClick: handleProcess,
        children: "\u751F\u6210\u8BC1\u4EF6\u7167"
      }), resultFileID && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Image, {
          src: resultFileID,
          className: "w-full h-64 rounded-lg",
          mode: "aspectFit"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.View, {
          className: "flex gap-3 mt-3",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_tarojs_components__WEBPACK_IMPORTED_MODULE_8__.Button, {
            className: "flex-1 bg-green-500 text-white rounded-full py-2",
            onClick: handleSave,
            children: "\u4FDD\u5B58\u5230\u76F8\u518C"
          })
        })]
      })]
    })]
  });
}

/***/ }),

/***/ "./src/pages/photo/index.tsx":
/*!***********************************!*\
  !*** ./src/pages/photo/index.tsx ***!
  \***********************************/
/***/ (function(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {

/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @tarojs/runtime */ "webpack/container/remote/@tarojs/runtime");
/* harmony import */ var _tarojs_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_photo_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !!../../../node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/photo/index!./index.tsx */ "./node_modules/@tarojs/taro-loader/lib/entry-cache.js?name=pages/photo/index!./src/pages/photo/index.tsx");


var config = {"navigationBarTitleText":"证件照制作"};


var inst = Page((0,_tarojs_runtime__WEBPACK_IMPORTED_MODULE_0__.createPageConfig)(_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_photo_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"], 'pages/photo/index', {root:{cn:[]}}, config || {}))


/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_tarojs_taro_loader_lib_entry_cache_js_name_pages_photo_index_index_tsx__WEBPACK_IMPORTED_MODULE_1__["default"]);


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(__webpack_require__.s = moduleId); }
/******/ __webpack_require__.O(0, ["taro","vendors","common"], function() { return __webpack_exec__("./src/pages/photo/index.tsx"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=index.js.map