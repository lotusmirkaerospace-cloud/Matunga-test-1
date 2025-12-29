(function(){
var translateObjs = {};
function trans(a, b) {
    var c = arguments['length'] === 0x1 ? [arguments[0x0]] : Array['apply'](null, arguments);
    return translateObjs[c[0x0]] = c, '';
}
function regTextVar(a, b) {
    var c = ![];
    return d(b);
    function d(k, l) {
        switch (k['toLowerCase']()) {
        case 'title':
        case 'subtitle':
        case 'photo.title':
        case 'photo.description':
            var m = (function () {
                switch (k['toLowerCase']()) {
                case 'title':
                case 'photo.title':
                    return 'media.label';
                case 'subtitle':
                    return 'media.data.subtitle';
                case 'photo.description':
                    return 'media.data.description';
                }
            }());
            if (m)
                return function () {
                    var r, s, t = (l && l['viewerName'] ? this['getComponentByName'](l['viewerName']) : undefined) || this['getMainViewer']();
                    if (k['toLowerCase']()['startsWith']('photo'))
                        r = this['getByClassName']('PhotoAlbumPlayListItem')['filter'](function (v) {
                            var w = v['get']('player');
                            return w && w['get']('viewerArea') == t;
                        })['map'](function (v) {
                            return v['get']('media')['get']('playList');
                        });
                    else
                        r = this['_getPlayListsWithViewer'](t), s = j['bind'](this, t);
                    if (!c) {
                        for (var u = 0x0; u < r['length']; ++u) {
                            r[u]['bind']('changing', f, this);
                        }
                        c = !![];
                    }
                    return i['call'](this, r, m, s);
                };
            break;
        case 'tour.name':
        case 'tour.description':
            return function () {
                return this['get']('data')['tour']['locManager']['trans'](k);
            };
        default:
            if (k['toLowerCase']()['startsWith']('viewer.')) {
                var n = k['split']('.'), o = n[0x1];
                if (o) {
                    var p = n['slice'](0x2)['join']('.');
                    return d(p, { 'viewerName': o });
                }
            } else {
                if (k['toLowerCase']()['startsWith']('quiz.') && 'Quiz' in TDV) {
                    var q = undefined, m = (function () {
                            switch (k['toLowerCase']()) {
                            case 'quiz.questions.answered':
                                return TDV['Quiz']['PROPERTY']['QUESTIONS_ANSWERED'];
                            case 'quiz.question.count':
                                return TDV['Quiz']['PROPERTY']['QUESTION_COUNT'];
                            case 'quiz.items.found':
                                return TDV['Quiz']['PROPERTY']['ITEMS_FOUND'];
                            case 'quiz.item.count':
                                return TDV['Quiz']['PROPERTY']['ITEM_COUNT'];
                            case 'quiz.score':
                                return TDV['Quiz']['PROPERTY']['SCORE'];
                            case 'quiz.score.total':
                                return TDV['Quiz']['PROPERTY']['TOTAL_SCORE'];
                            case 'quiz.time.remaining':
                                return TDV['Quiz']['PROPERTY']['REMAINING_TIME'];
                            case 'quiz.time.elapsed':
                                return TDV['Quiz']['PROPERTY']['ELAPSED_TIME'];
                            case 'quiz.time.limit':
                                return TDV['Quiz']['PROPERTY']['TIME_LIMIT'];
                            case 'quiz.media.items.found':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEMS_FOUND'];
                            case 'quiz.media.item.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_ITEM_COUNT'];
                            case 'quiz.media.questions.answered':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                            case 'quiz.media.question.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_QUESTION_COUNT'];
                            case 'quiz.media.score':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_SCORE'];
                            case 'quiz.media.score.total':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_TOTAL_SCORE'];
                            case 'quiz.media.index':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'];
                            case 'quiz.media.count':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_COUNT'];
                            case 'quiz.media.visited':
                                return TDV['Quiz']['PROPERTY']['PANORAMA_VISITED_COUNT'];
                            default:
                                var s = /quiz\.([\w_]+)\.(.+)/['exec'](k);
                                if (s) {
                                    q = s[0x1];
                                    switch ('quiz.' + s[0x2]) {
                                    case 'quiz.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['SCORE'];
                                    case 'quiz.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['TOTAL_SCORE'];
                                    case 'quiz.media.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEMS_FOUND'];
                                    case 'quiz.media.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_ITEM_COUNT'];
                                    case 'quiz.media.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTIONS_ANSWERED'];
                                    case 'quiz.media.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_QUESTION_COUNT'];
                                    case 'quiz.questions.answered':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTIONS_ANSWERED'];
                                    case 'quiz.question.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['QUESTION_COUNT'];
                                    case 'quiz.items.found':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEMS_FOUND'];
                                    case 'quiz.item.count':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['ITEM_COUNT'];
                                    case 'quiz.media.score':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_SCORE'];
                                    case 'quiz.media.score.total':
                                        return TDV['Quiz']['OBJECTIVE_PROPERTY']['PANORAMA_TOTAL_SCORE'];
                                    }
                                }
                            }
                        }());
                    if (m)
                        return function () {
                            var r = this['get']('data')['quiz'];
                            if (r) {
                                if (!c) {
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, t[u]['id'], m), this);
                                            }
                                        } else
                                            r['bind'](TDV['Quiz']['EVENT_OBJECTIVE_PROPERTIES_CHANGE'], h['call'](this, q, m), this);
                                    } else
                                        r['bind'](TDV['Quiz']['EVENT_PROPERTIES_CHANGE'], g['call'](this, m), this);
                                    c = !![];
                                }
                                try {
                                    var w = 0x0;
                                    if (q != undefined) {
                                        if (q == 'global') {
                                            var s = this['get']('data')['quizConfig'], t = s['objectives'];
                                            for (var u = 0x0, v = t['length']; u < v; ++u) {
                                                w += r['getObjective'](t[u]['id'], m);
                                            }
                                        } else
                                            w = r['getObjective'](q, m);
                                    } else {
                                        w = r['get'](m);
                                        if (m == TDV['Quiz']['PROPERTY']['PANORAMA_INDEX'])
                                            w += 0x1;
                                    }
                                    return w;
                                } catch (x) {
                                    return undefined;
                                }
                            }
                        };
                }
            }
            break;
        }
        return function () {
            return '';
        };
    }
    function e() {
        var k = this['get']('data');
        k['updateText'](k['translateObjs'][a]);
    }
    function f(k) {
        var l = k['data']['nextSelectedIndex'];
        if (l >= 0x0) {
            var m = k['source']['get']('items')[l], n = function () {
                    m['unbind']('begin', n, this), e['call'](this);
                };
            m['bind']('begin', n, this);
        }
    }
    function g(k) {
        return function (l) {
            k in l && e['call'](this);
        }['bind'](this);
    }
    function h(k, l) {
        return function (m, n) {
            k == m && l in n && e['call'](this);
        }['bind'](this);
    }
    function i(k, l, m) {
        for (var n = 0x0; n < k['length']; ++n) {
            var o = k[n], p = o['get']('selectedIndex');
            if (p >= 0x0) {
                var q = l['split']('.'), r = o['get']('items')[p];
                if (m !== undefined && !m['call'](this, r))
                    continue;
                for (var s = 0x0; s < q['length']; ++s) {
                    if (r == undefined)
                        return '';
                    r = 'get' in r ? r['get'](q[s]) : r[q[s]];
                }
                return r;
            }
        }
        return '';
    }
    function j(k, l) {
        var m = l['get']('player');
        return m !== undefined && m['get']('viewerArea') == k;
    }
}
var script = {"hash": "eda2e59bc61c927ccba028f832a288d00d82915ea4d283b895b145cd7add53df", "definitions": [{"pressedBackgroundOpacity":1,"layout":"horizontal","paddingTop":0,"paddingRight":0,"fontColor":"#000000","id":"Button_784FFC29_688E_A129_41C1_608E83C386B7_mobile","tabIndex":0,"paddingBottom":0,"rollOverBackgroundOpacity":1,"backgroundColor":["#FFFFFF"],"rollOverShadow":false,"fontFamily":"Cinzel Bold","verticalAlign":"middle","minHeight":1,"data":{"name":"0m"},"fontWeight":"bold","minWidth":1,"buttonGroup":"heights","backgroundColorRatios":[0],"pressedFontColor":"#FFFFFF","pressedBackgroundColor":["#000000"],"mode":"toggle","iconWidth":0,"rollOverFontColor":"#FFFFFF","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_7C1B0874_68F9_A13F_4193_98299B2030BB, 0, 0, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 0)","fontSize":"10px","pressedBackgroundColorRatios":[0],"rollOverBackgroundColor":["#000000"],"width":33.5,"height":20,"rollOverBackgroundColorRatios":[0],"paddingLeft":0,"borderColor":"#000000","iconHeight":0,"label":trans('Button_784FFC29_688E_A129_41C1_608E83C386B7_mobile.label'),"horizontalAlign":"center","class":"Button"},{"pressedBackgroundOpacity":1,"layout":"horizontal","paddingTop":0,"paddingRight":0,"fontColor":"#000000","id":"Button_7898DB9D_6889_A7EE_41D7_5F7A778549DB_mobile","tabIndex":0,"paddingBottom":0,"rollOverBackgroundOpacity":1,"backgroundColor":["#FFFFFF"],"rollOverShadow":false,"fontFamily":"Cinzel Bold","verticalAlign":"middle","minHeight":1,"data":{"name":"97m"},"fontWeight":"bold","minWidth":1,"buttonGroup":"heights","backgroundColorRatios":[0],"pressedFontColor":"#FFFFFF","pressedBackgroundColor":["#000000"],"mode":"toggle","iconWidth":0,"rollOverFontColor":"#FFFFFF","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_7C1B8874_68F9_A13F_41AA_9EDEE7434230, 0, 0, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 3)","fontSize":"10px","pressedBackgroundColorRatios":[0],"rollOverBackgroundColor":["#000000"],"width":33.5,"height":20,"rollOverBackgroundColorRatios":[0],"paddingLeft":0,"borderColor":"#000000","iconHeight":0,"label":trans('Button_7898DB9D_6889_A7EE_41D7_5F7A778549DB_mobile.label'),"horizontalAlign":"center","class":"Button"},{"pressedBackgroundOpacity":1,"layout":"horizontal","paddingTop":0,"paddingRight":0,"fontColor":"#000000","id":"Button_79E255CD_6889_6369_41B6_D722CA430FB0_mobile","tabIndex":0,"paddingBottom":0,"rollOverBackgroundOpacity":1,"backgroundColor":["#FFFFFF"],"rollOverShadow":false,"fontFamily":"Cinzel Bold","verticalAlign":"middle","minHeight":1,"data":{"name":"25"},"fontWeight":"bold","minWidth":1,"buttonGroup":"heights","backgroundColorRatios":[0],"pressedFontColor":"#FFFFFF","pressedBackgroundColor":["#000000"],"mode":"toggle","iconWidth":0,"rollOverFontColor":"#FFFFFF","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_7C1BC874_68F9_A13F_41D9_803C41B19732, 0, 0, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 1)","fontSize":"10px","pressedBackgroundColorRatios":[0],"rollOverBackgroundColor":["#000000"],"width":33.5,"height":20,"rollOverBackgroundColorRatios":[0],"paddingLeft":0,"borderColor":"#000000","iconHeight":0,"label":trans('Button_79E255CD_6889_6369_41B6_D722CA430FB0_mobile.label'),"horizontalAlign":"center","class":"Button"},{"pressedBackgroundOpacity":1,"layout":"horizontal","paddingTop":0,"paddingRight":0,"fontColor":"#000000","id":"Button_79CB3405_6889_A0D9_41CA_B8F6D7E73605_mobile","tabIndex":0,"paddingBottom":0,"rollOverBackgroundOpacity":1,"backgroundColor":["#FFFFFF"],"rollOverShadow":false,"fontFamily":"Cinzel Bold","verticalAlign":"middle","minHeight":1,"data":{"name":"71"},"fontWeight":"bold","minWidth":1,"buttonGroup":"heights","backgroundColorRatios":[0],"pressedFontColor":"#FFFFFF","pressedBackgroundColor":["#000000"],"mode":"toggle","iconWidth":0,"rollOverFontColor":"#FFFFFF","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_7C1BA874_68F9_A13F_41D0_A388103B9E3A, 0, 0, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 2)","fontSize":"10px","pressedBackgroundColorRatios":[0],"rollOverBackgroundColor":["#000000"],"width":33.5,"height":20,"rollOverBackgroundColorRatios":[0],"paddingLeft":0,"borderColor":"#000000","iconHeight":0,"label":trans('Button_79CB3405_6889_A0D9_41CA_B8F6D7E73605_mobile.label'),"horizontalAlign":"center","class":"Button"},{"hfov":360,"frames":[{"cube":{"levels":[{"rowCount":4,"height":4096,"url":"media/panorama_62B519CF_687A_E369_41C6_5D96D330883D_0/{face}/0/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":24,"width":24576},{"rowCount":2,"height":2048,"url":"media/panorama_62B519CF_687A_E369_41C6_5D96D330883D_0/{face}/1/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":12,"width":12288},{"rowCount":1,"height":1024,"url":"media/panorama_62B519CF_687A_E369_41C6_5D96D330883D_0/{face}/2/{row}_{column}.webp","tags":["ondemand","preload"],"class":"TiledImageResourceLevel","colCount":6,"width":6144}],"class":"ImageResource"},"thumbnailUrl":"media/panorama_62B519CF_687A_E369_41C6_5D96D330883D_t.webp","class":"CubicPanoramaFrame"}],"id":"panorama_62B519CF_687A_E369_41C6_5D96D330883D","data":{"label":"108m"},"thumbnailUrl":"media/panorama_62B519CF_687A_E369_41C6_5D96D330883D_t.webp","label":trans('panorama_62B519CF_687A_E369_41C6_5D96D330883D.label'),"class":"Panorama","vfov":180,"hfovMax":130},{"initialPosition":{"pitch":0,"yaw":0,"class":"PanoramaCameraPosition"},"class":"PanoramaCamera","id":"panorama_62B53213_687A_E0F9_41C4_7EC71825A3E5_camera","initialSequence":"this.sequence_6291FA4B_687A_E169_41C5_D5B8F752B9E6","enterPointingToHorizon":true},{"initialPosition":{"pitch":0,"yaw":0,"class":"PanoramaCameraPosition"},"class":"PanoramaCamera","id":"panorama_62AA80CE_687A_A16B_41CE_2FBBEF304314_camera","initialSequence":"this.sequence_62910A4A_687A_E16B_41D8_0B838BB7FE17","enterPointingToHorizon":true},{"initialPosition":{"pitch":0,"yaw":0,"class":"PanoramaCameraPosition"},"class":"PanoramaCamera","id":"panorama_6451D820_687A_A0D6_415D_E24BDACBA010_camera","initialSequence":"this.sequence_629DFA4A_687A_E16B_41B9_EC4888AD000D","enterPointingToHorizon":true},{"mouseControlMode":"drag_rotation","arrowKeysAction":"translate","aaEnabled":true,"viewerArea":"this.MainViewer_mobile","displayPlaybackBar":true,"touchControlMode":"drag_rotation","keepModel3DLoadedWithoutLocation":true,"class":"PanoramaPlayer","id":"MainViewer_mobilePanoramaPlayer"},{"layout":"vertical","id":"Container_78F4803F_6899_A129_41D4_4D9AA6EA5136_mobile","backgroundOpacity":0,"scrollBarOpacity":0.51,"data":{"name":"Upper container"},"overflow":"scroll","verticalAlign":"middle","minHeight":10,"minWidth":10,"gap":10,"scrollBarColor":"#000000","scrollBarWidth":5,"width":"100%","propagateClick":false,"height":"45%","children":["this.Button_78187ED0_688B_6177_41D6_5A934A3F464D_mobile","this.Button_7898DB9D_6889_A7EE_41D7_5F7A778549DB_mobile","this.Button_79CB3405_6889_A0D9_41CA_B8F6D7E73605_mobile","this.Button_79E255CD_6889_6369_41B6_D722CA430FB0_mobile","this.Button_784FFC29_688E_A129_41C1_608E83C386B7_mobile"],"horizontalAlign":"center","class":"Container","scrollBarMargin":1},{"id":"mainPlayList","items":["this.PanoramaPlayListItem_7C1B0874_68F9_A13F_4193_98299B2030BB","this.PanoramaPlayListItem_7C1BC874_68F9_A13F_41D9_803C41B19732","this.PanoramaPlayListItem_7C1BA874_68F9_A13F_41D0_A388103B9E3A","this.PanoramaPlayListItem_7C1B8874_68F9_A13F_41AA_9EDEE7434230","this.PanoramaPlayListItem_7C185874_68F9_A13F_41D6_1F33EE1C2E42",{"camera":"this.panorama_62B53213_687A_E0F9_41C4_7EC71825A3E5_camera","media":"this.panorama_62B53213_687A_E0F9_41C4_7EC71825A3E5","end":"this.trigger('tourEnded')","player":"this.MainViewer_mobilePanoramaPlayer","begin":"this.setEndToItemIndex(this.mainPlayList, 5, 0)","class":"PanoramaPlayListItem"}],"class":"PlayList"},{"hfov":360,"frames":[{"cube":{"levels":[{"rowCount":4,"height":4096,"url":"media/panorama_62B53213_687A_E0F9_41C4_7EC71825A3E5_0/{face}/0/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":24,"width":24576},{"rowCount":2,"height":2048,"url":"media/panorama_62B53213_687A_E0F9_41C4_7EC71825A3E5_0/{face}/1/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":12,"width":12288},{"rowCount":1,"height":1024,"url":"media/panorama_62B53213_687A_E0F9_41C4_7EC71825A3E5_0/{face}/2/{row}_{column}.webp","tags":["ondemand","preload"],"class":"TiledImageResourceLevel","colCount":6,"width":6144}],"class":"ImageResource"},"thumbnailUrl":"media/panorama_62B53213_687A_E0F9_41C4_7EC71825A3E5_t.webp","class":"CubicPanoramaFrame"}],"id":"panorama_62B53213_687A_E0F9_41C4_7EC71825A3E5","data":{"label":"DJI_20251228122822_0015_D"},"thumbnailUrl":"media/panorama_62B53213_687A_E0F9_41C4_7EC71825A3E5_t.webp","label":trans('panorama_62B53213_687A_E0F9_41C4_7EC71825A3E5.label'),"class":"Panorama","vfov":180,"hfovMax":130},{"playbackBarHeadWidth":6,"subtitlesTextShadowHorizontalLength":1,"vrPointerColor":"#FFFFFF","progressBorderRadius":2,"playbackBarProgressBorderSize":0,"progressBarBackgroundColor":["#3399FF"],"playbackBarBackgroundColorDirection":"vertical","subtitlesTextShadowVerticalLength":1,"left":0,"playbackBarRight":0,"toolTipBackgroundColor":"#F6F6F6","firstTransitionDuration":0,"playbackBarProgressBorderRadius":0,"playbackBarProgressBackgroundColor":["#3399FF"],"progressBackgroundColor":["#000000"],"progressLeft":"33%","surfaceReticleColor":"#FFFFFF","subtitlesFontFamily":"Arial","subtitlesBackgroundOpacity":0.2,"data":{"name":"Main Viewer"},"toolTipFontFamily":"Arial","subtitlesGap":0,"playbackBarHeadShadowOpacity":0.7,"progressBackgroundColorRatios":[0],"subtitlesBackgroundColor":"#000000","playbackBarHeadShadowBlurRadius":1.5,"playbackBarProgressBackgroundColorRatios":[0],"subtitlesBorderColor":"#FFFFFF","playbackBarLeft":0,"playbackBarHeadHeight":15,"toolTipBorderRadius":1,"toolTipShadowBlurRadius":1,"progressOpacity":0.7,"progressRight":"33%","progressBarBackgroundColorDirection":"horizontal","playbackBarHeadShadowColor":"#000000","playbackBarBorderColor":"#FFFFFF","playbackBarBorderRadius":0,"id":"MainViewer_mobile","playbackBarHeadBorderSize":0,"toolTipTextShadowColor":"#000000","playbackBarHeadBackgroundColorRatios":[0,1],"progressBarBorderColor":"#000000","progressBottom":10,"toolTipShadowColor":"#333138","toolTipFontSize":"1.11vmin","playbackBarHeadShadow":true,"progressBarBackgroundColorRatios":[0],"playbackBarProgressBorderColor":"#000000","progressHeight":2,"minHeight":25,"playbackBarHeadBorderColor":"#000000","minWidth":50,"toolTipPaddingLeft":3,"progressBorderSize":0,"playbackBarHeadBackgroundColor":["#111111","#666666"],"playbackBarBottom":5,"subtitlesTextShadowColor":"#000000","progressBarBorderRadius":2,"surfaceReticleSelectionColor":"#FFFFFF","playbackBarBackgroundOpacity":1,"playbackBarHeadBorderRadius":0,"playbackBarBackgroundColor":["#FFFFFF"],"playbackBarBorderSize":0,"vrPointerSelectionColor":"#FF6600","toolTipBorderColor":"#767676","subtitlesTop":0,"subtitlesBottom":50,"toolTipPaddingRight":3,"toolTipFontColor":"#606060","propagateClick":false,"subtitlesFontColor":"#FFFFFF","vrThumbstickRotationStep":20,"height":"100%","toolTipTextShadowBlurRadius":1,"progressBarBorderSize":0,"width":"100%","progressBorderColor":"#000000","vrPointerSelectionTime":2000,"subtitlesFontSize":"3vmin","class":"ViewerArea","playbackBarHeight":10,"subtitlesTextShadowOpacity":1},{"hfov":360,"frames":[{"cube":{"levels":[{"rowCount":4,"height":4096,"url":"media/panorama_62B6C17A_687A_E32B_41C5_21755A0C9689_0/{face}/0/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":24,"width":24576},{"rowCount":2,"height":2048,"url":"media/panorama_62B6C17A_687A_E32B_41C5_21755A0C9689_0/{face}/1/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":12,"width":12288},{"rowCount":1,"height":1024,"url":"media/panorama_62B6C17A_687A_E32B_41C5_21755A0C9689_0/{face}/2/{row}_{column}.webp","tags":["ondemand","preload"],"class":"TiledImageResourceLevel","colCount":6,"width":6144}],"class":"ImageResource"},"thumbnailUrl":"media/panorama_62B6C17A_687A_E32B_41C5_21755A0C9689_t.webp","class":"CubicPanoramaFrame"}],"id":"panorama_62B6C17A_687A_E32B_41C5_21755A0C9689","data":{"label":"97m"},"thumbnailUrl":"media/panorama_62B6C17A_687A_E32B_41C5_21755A0C9689_t.webp","label":trans('panorama_62B6C17A_687A_E32B_41C5_21755A0C9689.label'),"class":"Panorama","vfov":180,"hfovMax":130},{"hfov":360,"frames":[{"cube":{"levels":[{"rowCount":4,"height":4096,"url":"media/panorama_62B50923_687A_A0D9_41B3_04AF6380F8DE_0/{face}/0/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":24,"width":24576},{"rowCount":2,"height":2048,"url":"media/panorama_62B50923_687A_A0D9_41B3_04AF6380F8DE_0/{face}/1/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":12,"width":12288},{"rowCount":1,"height":1024,"url":"media/panorama_62B50923_687A_A0D9_41B3_04AF6380F8DE_0/{face}/2/{row}_{column}.webp","tags":["ondemand","preload"],"class":"TiledImageResourceLevel","colCount":6,"width":6144}],"class":"ImageResource"},"thumbnailUrl":"media/panorama_62B50923_687A_A0D9_41B3_04AF6380F8DE_t.webp","class":"CubicPanoramaFrame"}],"id":"panorama_62B50923_687A_A0D9_41B3_04AF6380F8DE","data":{"label":"71m"},"thumbnailUrl":"media/panorama_62B50923_687A_A0D9_41B3_04AF6380F8DE_t.webp","label":trans('panorama_62B50923_687A_A0D9_41B3_04AF6380F8DE.label'),"class":"Panorama","vfov":180,"hfovMax":130},{"initialPosition":{"pitch":0,"yaw":0,"class":"PanoramaCameraPosition"},"class":"PanoramaCamera","id":"panorama_62B519CF_687A_E369_41C6_5D96D330883D_camera","initialSequence":"this.sequence_6291AA4B_687A_E169_41B7_1B7A929716EF","enterPointingToHorizon":true},{"initialPosition":{"pitch":0,"yaw":0,"class":"PanoramaCameraPosition"},"class":"PanoramaCamera","id":"panorama_62B6C17A_687A_E32B_41C5_21755A0C9689_camera","initialSequence":"this.sequence_62914A4B_687A_E169_41C7_06740D8ABA5F","enterPointingToHorizon":true},{"hfov":360,"frames":[{"cube":{"levels":[{"rowCount":4,"height":4096,"url":"media/panorama_6451D820_687A_A0D6_415D_E24BDACBA010_0/{face}/0/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":24,"width":24576},{"rowCount":2,"height":2048,"url":"media/panorama_6451D820_687A_A0D6_415D_E24BDACBA010_0/{face}/1/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":12,"width":12288},{"rowCount":1,"height":1024,"url":"media/panorama_6451D820_687A_A0D6_415D_E24BDACBA010_0/{face}/2/{row}_{column}.webp","tags":["ondemand","preload"],"class":"TiledImageResourceLevel","colCount":6,"width":6144}],"class":"ImageResource"},"thumbnailUrl":"media/panorama_6451D820_687A_A0D6_415D_E24BDACBA010_t.webp","class":"CubicPanoramaFrame"}],"id":"panorama_6451D820_687A_A0D6_415D_E24BDACBA010","data":{"label":"0m"},"thumbnailUrl":"media/panorama_6451D820_687A_A0D6_415D_E24BDACBA010_t.webp","label":trans('panorama_6451D820_687A_A0D6_415D_E24BDACBA010.label'),"class":"Panorama","vfov":180,"hfovMax":130},{"hfov":360,"frames":[{"cube":{"levels":[{"rowCount":4,"height":4096,"url":"media/panorama_62AA80CE_687A_A16B_41CE_2FBBEF304314_0/{face}/0/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":24,"width":24576},{"rowCount":2,"height":2048,"url":"media/panorama_62AA80CE_687A_A16B_41CE_2FBBEF304314_0/{face}/1/{row}_{column}.webp","tags":"ondemand","class":"TiledImageResourceLevel","colCount":12,"width":12288},{"rowCount":1,"height":1024,"url":"media/panorama_62AA80CE_687A_A16B_41CE_2FBBEF304314_0/{face}/2/{row}_{column}.webp","tags":["ondemand","preload"],"class":"TiledImageResourceLevel","colCount":6,"width":6144}],"class":"ImageResource"},"thumbnailUrl":"media/panorama_62AA80CE_687A_A16B_41CE_2FBBEF304314_t.webp","class":"CubicPanoramaFrame"}],"id":"panorama_62AA80CE_687A_A16B_41CE_2FBBEF304314","data":{"label":"25m"},"thumbnailUrl":"media/panorama_62AA80CE_687A_A16B_41CE_2FBBEF304314_t.webp","label":trans('panorama_62AA80CE_687A_A16B_41CE_2FBBEF304314.label'),"class":"Panorama","vfov":180,"hfovMax":130},{"layout":"vertical","id":"Container_668FDC07_689F_A0D9_41C9_2CC868E5E64C_mobile","backgroundOpacity":0,"left":"0%","scrollBarOpacity":0.48,"overflow":"scroll","verticalAlign":"middle","minHeight":10,"data":{"name":"Global container"},"minWidth":10,"gap":5,"scrollBarColor":"#000000","top":"0%","scrollBarWidth":5,"width":"10%","propagateClick":false,"height":"100%","children":["this.Container_78F4803F_6899_A129_41D4_4D9AA6EA5136_mobile"],"horizontalAlign":"center","class":"Container","scrollBarMargin":1},{"initialPosition":{"pitch":0,"yaw":0,"class":"PanoramaCameraPosition"},"class":"PanoramaCamera","id":"panorama_62B50923_687A_A0D9_41B3_04AF6380F8DE_camera","initialSequence":"this.sequence_62916A4B_687A_E169_41C9_438492C6A15F","enterPointingToHorizon":true},{"pressedBackgroundOpacity":1,"layout":"horizontal","paddingTop":0,"paddingRight":0,"fontColor":"#000000","id":"Button_78187ED0_688B_6177_41D6_5A934A3F464D_mobile","tabIndex":0,"paddingBottom":0,"rollOverBackgroundOpacity":1,"backgroundColor":["#FFFFFF"],"rollOverShadow":false,"fontFamily":"Cinzel Bold","verticalAlign":"middle","minHeight":1,"data":{"name":"108m"},"fontWeight":"bold","minWidth":1,"buttonGroup":"heights","backgroundColorRatios":[0],"pressedFontColor":"#FFFFFF","pressedBackgroundColor":["#000000"],"mode":"toggle","iconWidth":0,"rollOverFontColor":"#FFFFFF","click":"this.setPanoramaCameraWithSpot(this.mainPlayList, this.PanoramaPlayListItem_7C185874_68F9_A13F_41D6_1F33EE1C2E42, 0, 0, NaN || TDV.Player.DEFAULT_PANORAMA_HFOV); this.setPlayListSelectedIndex(this.mainPlayList, 4)","fontSize":"10px","pressedBackgroundColorRatios":[0],"rollOverBackgroundColor":["#000000"],"width":33.5,"height":20,"rollOverBackgroundColorRatios":[0],"paddingLeft":0,"borderColor":"#000000","iconHeight":0,"label":trans('Button_78187ED0_688B_6177_41D6_5A934A3F464D_mobile.label'),"horizontalAlign":"center","class":"Button"},{"class":"PanoramaCameraSequence","id":"sequence_6291FA4B_687A_E169_41C5_D5B8F752B9E6","movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}]},{"class":"PanoramaCameraSequence","id":"sequence_62910A4A_687A_E16B_41D8_0B838BB7FE17","movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}]},{"class":"PanoramaCameraSequence","id":"sequence_629DFA4A_687A_E16B_41B9_EC4888AD000D","movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}]},{"camera":"this.panorama_6451D820_687A_A0D6_415D_E24BDACBA010_camera","media":"this.panorama_6451D820_687A_A0D6_415D_E24BDACBA010","player":"this.MainViewer_mobilePanoramaPlayer","id":"PanoramaPlayListItem_7C1B0874_68F9_A13F_4193_98299B2030BB","begin":"this.setEndToItemIndex(this.mainPlayList, 0, 1)","class":"PanoramaPlayListItem"},{"camera":"this.panorama_62AA80CE_687A_A16B_41CE_2FBBEF304314_camera","media":"this.panorama_62AA80CE_687A_A16B_41CE_2FBBEF304314","player":"this.MainViewer_mobilePanoramaPlayer","id":"PanoramaPlayListItem_7C1BC874_68F9_A13F_41D9_803C41B19732","begin":"this.setEndToItemIndex(this.mainPlayList, 1, 2)","class":"PanoramaPlayListItem"},{"camera":"this.panorama_62B50923_687A_A0D9_41B3_04AF6380F8DE_camera","media":"this.panorama_62B50923_687A_A0D9_41B3_04AF6380F8DE","player":"this.MainViewer_mobilePanoramaPlayer","id":"PanoramaPlayListItem_7C1BA874_68F9_A13F_41D0_A388103B9E3A","begin":"this.setEndToItemIndex(this.mainPlayList, 2, 3)","class":"PanoramaPlayListItem"},{"camera":"this.panorama_62B6C17A_687A_E32B_41C5_21755A0C9689_camera","media":"this.panorama_62B6C17A_687A_E32B_41C5_21755A0C9689","player":"this.MainViewer_mobilePanoramaPlayer","id":"PanoramaPlayListItem_7C1B8874_68F9_A13F_41AA_9EDEE7434230","begin":"this.setEndToItemIndex(this.mainPlayList, 3, 4)","class":"PanoramaPlayListItem"},{"camera":"this.panorama_62B519CF_687A_E369_41C6_5D96D330883D_camera","media":"this.panorama_62B519CF_687A_E369_41C6_5D96D330883D","player":"this.MainViewer_mobilePanoramaPlayer","id":"PanoramaPlayListItem_7C185874_68F9_A13F_41D6_1F33EE1C2E42","begin":"this.setEndToItemIndex(this.mainPlayList, 4, 5)","class":"PanoramaPlayListItem"},{"class":"PanoramaCameraSequence","id":"sequence_6291AA4B_687A_E169_41B7_1B7A929716EF","movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}]},{"class":"PanoramaCameraSequence","id":"sequence_62914A4B_687A_E169_41C7_06740D8ABA5F","movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}]},{"class":"PanoramaCameraSequence","id":"sequence_62916A4B_687A_E169_41C9_438492C6A15F","movements":[{"yawSpeed":7.96,"easing":"cubic_in","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"yawDelta":323,"class":"DistancePanoramaCameraMovement"},{"yawSpeed":7.96,"easing":"cubic_out","yawDelta":18.5,"class":"DistancePanoramaCameraMovement"}]}],"children":["this.MainViewer_mobile","this.Container_668FDC07_689F_A0D9_41C9_2CC868E5E64C_mobile"],"layout":"absolute","id":"rootPlayer","data":{"defaultLocale":"en","history":{},"displayTooltipInTouchScreens":true,"textToSpeechConfig":{"pitch":1,"volume":1,"speechOnTooltip":false,"stopBackgroundAudio":false,"rate":1,"speechOnQuizQuestion":false,"speechOnInfoWindow":false},"name":"Player659","locales":{"en":"locale/en.txt"}},"backgroundColor":["#FFFFFF"],"defaultMenu":["fullscreen","mute","rotation"],"minHeight":0,"minWidth":0,"gap":10,"backgroundColorRatios":[0],"start":"this.init()","scrollBarColor":"#000000","width":"100%","propagateClick":false,"height":"100%","watermark":false,"scripts":{"stopGlobalAudio":TDV.Tour.Script.stopGlobalAudio,"setValue":TDV.Tour.Script.setValue,"stopGlobalAudios":TDV.Tour.Script.stopGlobalAudios,"stopTextToSpeech":TDV.Tour.Script.stopTextToSpeech,"sendAnalyticsData":TDV.Tour.Script.sendAnalyticsData,"mixObject":TDV.Tour.Script.mixObject,"setCameraSameSpotAsMedia":TDV.Tour.Script.setCameraSameSpotAsMedia,"getKey":TDV.Tour.Script.getKey,"quizFinish":TDV.Tour.Script.quizFinish,"setComponentVisibility":TDV.Tour.Script.setComponentVisibility,"_getPlayListsWithViewer":TDV.Tour.Script._getPlayListsWithViewer,"clone":TDV.Tour.Script.clone,"setComponentsVisibilityByTags":TDV.Tour.Script.setComponentsVisibilityByTags,"getPlayListWithItem":TDV.Tour.Script.getPlayListWithItem,"takeScreenshot":TDV.Tour.Script.takeScreenshot,"toggleTextToSpeechComponent":TDV.Tour.Script.toggleTextToSpeechComponent,"textToSpeech":TDV.Tour.Script.textToSpeech,"getFirstPlayListWithMedia":TDV.Tour.Script.getFirstPlayListWithMedia,"openLink":TDV.Tour.Script.openLink,"getPlayListItems":TDV.Tour.Script.getPlayListItems,"triggerOverlay":TDV.Tour.Script.triggerOverlay,"setEndToItemIndex":TDV.Tour.Script.setEndToItemIndex,"getPlayListItemByMedia":TDV.Tour.Script.getPlayListItemByMedia,"textToSpeechComponent":TDV.Tour.Script.textToSpeechComponent,"updateDeepLink":TDV.Tour.Script.updateDeepLink,"getPlayListItemIndexByMedia":TDV.Tour.Script.getPlayListItemIndexByMedia,"updateIndexGlobalZoomImage":TDV.Tour.Script.updateIndexGlobalZoomImage,"setMainMediaByIndex":TDV.Tour.Script.setMainMediaByIndex,"getPixels":TDV.Tour.Script.getPixels,"updateMediaLabelFromPlayList":TDV.Tour.Script.updateMediaLabelFromPlayList,"autotriggerAtStart":TDV.Tour.Script.autotriggerAtStart,"getRootOverlay":TDV.Tour.Script.getRootOverlay,"getQuizTotalObjectiveProperty":TDV.Tour.Script.getQuizTotalObjectiveProperty,"changeBackgroundWhilePlay":TDV.Tour.Script.changeBackgroundWhilePlay,"getStateTextToSpeech":TDV.Tour.Script.getStateTextToSpeech,"setMainMediaByName":TDV.Tour.Script.setMainMediaByName,"visibleComponentsIfPlayerFlagEnabled":TDV.Tour.Script.visibleComponentsIfPlayerFlagEnabled,"changeOpacityWhilePlay":TDV.Tour.Script.changeOpacityWhilePlay,"historyGoBack":TDV.Tour.Script.historyGoBack,"setMediaBehaviour":TDV.Tour.Script.setMediaBehaviour,"enableVR":TDV.Tour.Script.enableVR,"setModel3DCameraWithCurrentSpot":TDV.Tour.Script.setModel3DCameraWithCurrentSpot,"historyGoForward":TDV.Tour.Script.historyGoForward,"setModel3DCameraSpot":TDV.Tour.Script.setModel3DCameraSpot,"disableVR":TDV.Tour.Script.disableVR,"setModel3DCameraSequence":TDV.Tour.Script.setModel3DCameraSequence,"htmlToPlainText":TDV.Tour.Script.htmlToPlainText,"changePlayListWithSameSpot":TDV.Tour.Script.changePlayListWithSameSpot,"toggleVR":TDV.Tour.Script.toggleVR,"cloneGeneric":TDV.Tour.Script.cloneGeneric,"registerKey":TDV.Tour.Script.registerKey,"cloneBindings":TDV.Tour.Script.cloneBindings,"initAnalytics":TDV.Tour.Script.initAnalytics,"setObjectsVisibility":TDV.Tour.Script.setObjectsVisibility,"updateVideoCues":TDV.Tour.Script.updateVideoCues,"clonePanoramaCamera":TDV.Tour.Script.clonePanoramaCamera,"initOverlayGroupRotationOnClick":TDV.Tour.Script.initOverlayGroupRotationOnClick,"setMapLocation":TDV.Tour.Script.setMapLocation,"unregisterKey":TDV.Tour.Script.unregisterKey,"copyObjRecursively":TDV.Tour.Script.copyObjRecursively,"init":TDV.Tour.Script.init,"setObjectsVisibilityByTags":TDV.Tour.Script.setObjectsVisibilityByTags,"existsKey":TDV.Tour.Script.existsKey,"setOverlaysVisibility":TDV.Tour.Script.setOverlaysVisibility,"_initSplitViewer":TDV.Tour.Script._initSplitViewer,"setObjectsVisibilityByID":TDV.Tour.Script.setObjectsVisibilityByID,"setOverlayBehaviour":TDV.Tour.Script.setOverlayBehaviour,"initQuiz":TDV.Tour.Script.initQuiz,"setOverlaysVisibilityByTags":TDV.Tour.Script.setOverlaysVisibilityByTags,"_initTwinsViewer":TDV.Tour.Script._initTwinsViewer,"copyToClipboard":TDV.Tour.Script.copyToClipboard,"createTweenModel3D":TDV.Tour.Script.createTweenModel3D,"isCardboardViewMode":TDV.Tour.Script.isCardboardViewMode,"setPanoramaCameraWithSpot":TDV.Tour.Script.setPanoramaCameraWithSpot,"isPanorama":TDV.Tour.Script.isPanorama,"assignObjRecursively":TDV.Tour.Script.assignObjRecursively,"setPanoramaCameraWithCurrentSpot":TDV.Tour.Script.setPanoramaCameraWithCurrentSpot,"setPlayListSelectedIndex":TDV.Tour.Script.setPlayListSelectedIndex,"keepCompVisible":TDV.Tour.Script.keepCompVisible,"fixTogglePlayPauseButton":TDV.Tour.Script.fixTogglePlayPauseButton,"setSurfaceSelectionHotspotMode":TDV.Tour.Script.setSurfaceSelectionHotspotMode,"_initItemWithComps":TDV.Tour.Script._initItemWithComps,"executeAudioAction":TDV.Tour.Script.executeAudioAction,"executeJS":TDV.Tour.Script.executeJS,"_initTTSTooltips":TDV.Tour.Script._initTTSTooltips,"downloadFile":TDV.Tour.Script.downloadFile,"executeAudioActionByTags":TDV.Tour.Script.executeAudioActionByTags,"executeFunctionWhenChange":TDV.Tour.Script.executeFunctionWhenChange,"loadFromCurrentMediaPlayList":TDV.Tour.Script.loadFromCurrentMediaPlayList,"setStartTimeVideoSync":TDV.Tour.Script.setStartTimeVideoSync,"setStartTimeVideo":TDV.Tour.Script.setStartTimeVideo,"getActiveMediaWithViewer":TDV.Tour.Script.getActiveMediaWithViewer,"restartTourWithoutInteraction":TDV.Tour.Script.restartTourWithoutInteraction,"getActivePlayerWithViewer":TDV.Tour.Script.getActivePlayerWithViewer,"createTween":TDV.Tour.Script.createTween,"skip3DTransitionOnce":TDV.Tour.Script.skip3DTransitionOnce,"getActivePlayersWithViewer":TDV.Tour.Script.getActivePlayersWithViewer,"pauseCurrentPlayers":TDV.Tour.Script.pauseCurrentPlayers,"shareSocial":TDV.Tour.Script.shareSocial,"openEmbeddedPDF":TDV.Tour.Script.openEmbeddedPDF,"getAudioByTags":TDV.Tour.Script.getAudioByTags,"pauseGlobalAudiosWhilePlayItem":TDV.Tour.Script.pauseGlobalAudiosWhilePlayItem,"showComponentsWhileMouseOver":TDV.Tour.Script.showComponentsWhileMouseOver,"getCurrentPlayerWithMedia":TDV.Tour.Script.getCurrentPlayerWithMedia,"pauseGlobalAudio":TDV.Tour.Script.pauseGlobalAudio,"setDirectionalPanoramaAudio":TDV.Tour.Script.setDirectionalPanoramaAudio,"getCurrentPlayers":TDV.Tour.Script.getCurrentPlayers,"pauseGlobalAudios":TDV.Tour.Script.pauseGlobalAudios,"getMainViewer":TDV.Tour.Script.getMainViewer,"getGlobalAudio":TDV.Tour.Script.getGlobalAudio,"playAudioList":TDV.Tour.Script.playAudioList,"showPopupMedia":TDV.Tour.Script.showPopupMedia,"showPopupPanoramaOverlay":TDV.Tour.Script.showPopupPanoramaOverlay,"showWindow":TDV.Tour.Script.showWindow,"playGlobalAudioWhilePlayActiveMedia":TDV.Tour.Script.playGlobalAudioWhilePlayActiveMedia,"getPlayListsWithMedia":TDV.Tour.Script.getPlayListsWithMedia,"showPopupPanoramaVideoOverlay":TDV.Tour.Script.showPopupPanoramaVideoOverlay,"getMediaByName":TDV.Tour.Script.getMediaByName,"playGlobalAudioWhilePlay":TDV.Tour.Script.playGlobalAudioWhilePlay,"getMediaByTags":TDV.Tour.Script.getMediaByTags,"playGlobalAudio":TDV.Tour.Script.playGlobalAudio,"showPopupImage":TDV.Tour.Script.showPopupImage,"startModel3DWithCameraSpot":TDV.Tour.Script.startModel3DWithCameraSpot,"startPanoramaWithModel":TDV.Tour.Script.startPanoramaWithModel,"getComponentByName":TDV.Tour.Script.getComponentByName,"startPanoramaWithCamera":TDV.Tour.Script.startPanoramaWithCamera,"getComponentsByTags":TDV.Tour.Script.getComponentsByTags,"quizSetItemFound":TDV.Tour.Script.quizSetItemFound,"getMediaFromPlayer":TDV.Tour.Script.getMediaFromPlayer,"quizShowQuestion":TDV.Tour.Script.quizShowQuestion,"startMeasurement":TDV.Tour.Script.startMeasurement,"getMediaWidth":TDV.Tour.Script.getMediaWidth,"stopMeasurement":TDV.Tour.Script.stopMeasurement,"getMediaHeight":TDV.Tour.Script.getMediaHeight,"toggleMeasurement":TDV.Tour.Script.toggleMeasurement,"getModel3DInnerObject":TDV.Tour.Script.getModel3DInnerObject,"cleanAllMeasurements":TDV.Tour.Script.cleanAllMeasurements,"_getObjectsByTags":TDV.Tour.Script._getObjectsByTags,"translate":TDV.Tour.Script.translate,"cleanSelectedMeasurements":TDV.Tour.Script.cleanSelectedMeasurements,"getOverlays":TDV.Tour.Script.getOverlays,"quizResumeTimer":TDV.Tour.Script.quizResumeTimer,"setMeasurementsVisibility":TDV.Tour.Script.setMeasurementsVisibility,"quizPauseTimer":TDV.Tour.Script.quizPauseTimer,"getOverlaysByTags":TDV.Tour.Script.getOverlaysByTags,"quizShowScore":TDV.Tour.Script.quizShowScore,"toggleMeasurementsVisibility":TDV.Tour.Script.toggleMeasurementsVisibility,"getOverlaysByGroupname":TDV.Tour.Script.getOverlaysByGroupname,"resumePlayers":TDV.Tour.Script.resumePlayers,"setMeasurementUnits":TDV.Tour.Script.setMeasurementUnits,"getPanoramaOverlayByName":TDV.Tour.Script.getPanoramaOverlayByName,"setLocale":TDV.Tour.Script.setLocale,"stopAndGoCamera":TDV.Tour.Script.stopAndGoCamera,"quizShowTimeout":TDV.Tour.Script.quizShowTimeout,"getPanoramaOverlaysByTags":TDV.Tour.Script.getPanoramaOverlaysByTags,"quizStart":TDV.Tour.Script.quizStart,"syncPlaylists":TDV.Tour.Script.syncPlaylists,"resumeGlobalAudios":TDV.Tour.Script.resumeGlobalAudios},"class":"Player","scrollBarMargin":2};
if (script['data'] == undefined)
    script['data'] = {};
script['data']['translateObjs'] = translateObjs, script['data']['createQuizConfig'] = function () {
    var a = {};
    return this['get']('data')['translateObjs'] = translateObjs, a;
}, TDV['PlayerAPI']['defineScript'](script);
//# sourceMappingURL=script_device.js.map
})();
//Generated with v2025.1.36, Mon Dec 29 2025
//