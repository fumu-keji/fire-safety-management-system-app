<template>
  <div id="vant_page_1" class="vant_page_1">
    <vant-normal-component
      id="vant_normal_1"
      ref="vant_normal_1"
      class="vant_normal_1"
    >
      <vant-normal-component
        id="vant_normal_2"
        ref="vant_normal_2"
        class="vant_normal_2"
      >
        <vant-flex-component
          id="vant_flex_1"
          ref="vant_flex_1"
          class="vant_flex_1"
        >
          <vant-image-component
            id="vant_image_1"
            class="vant_image_1"
            ref="vant_image_1"
            fit="cover"
            src="8290554823573539.png"
          />
          <vant-normal-component
            id="vant_normal_3"
            ref="vant_normal_3"
            class="vant_normal_3"
          >
            <vant-text-component
              id="vant_text_1"
              class="vant_text_1"
              ref="vant_text_1"
              text="张三"
            />
            <vant-text-component
              id="vant_text_2"
              class="vant_text_2"
              ref="vant_text_2"
              text="安全管理部 · 安全主管"
            />
          </vant-normal-component>
        </vant-flex-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_4"
        ref="vant_normal_4"
        class="vant_normal_4"
      >
        <vant-text-component
          id="vant_text_3"
          class="vant_text_3"
          ref="vant_text_3"
          text="我的安全"
        />
        <vant-flex-component
          id="vant_flex_2"
          ref="vant_flex_2"
          class="vant_flex_2"
        >
          <vant-normal-component
            id="vant_normal_5"
            ref="vant_normal_5"
            class="vant_normal_5"
          >
            <vant-flex-component
              id="vant_flex_3"
              ref="vant_flex_3"
              class="vant_flex_3"
            >
              <vant-normal-component
                id="vant_normal_6"
                ref="vant_normal_6"
                class="vant_normal_6"
              >
                <vant-text-component
                  id="vant_text_4"
                  class="vant_text_4"
                  ref="vant_text_4"
                  text="5"
                />
                <vant-text-component
                  id="vant_text_5"
                  class="vant_text_5"
                  ref="vant_text_5"
                  text="待整改任务"
                />
              </vant-normal-component>
              <vant-image-component
                id="vant_image_2"
                class="vant_image_2"
                ref="vant_image_2"
                fit="contain"
                src="8307991570808866.png"
              />
            </vant-flex-component>
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_7"
            ref="vant_normal_7"
            class="vant_normal_7"
          >
            <vant-flex-component
              id="vant_flex_4"
              ref="vant_flex_4"
              class="vant_flex_4"
            >
              <vant-normal-component
                id="vant_normal_8"
                ref="vant_normal_8"
                class="vant_normal_8"
              >
                <vant-text-component
                  id="vant_text_6"
                  class="vant_text_6"
                  ref="vant_text_6"
                  text="3"
                />
                <vant-text-component
                  id="vant_text_7"
                  class="vant_text_7"
                  ref="vant_text_7"
                  text="待复查项"
                />
              </vant-normal-component>
              <vant-image-component
                id="vant_image_3"
                class="vant_image_3"
                ref="vant_image_3"
                fit="contain"
                src="8307990874554402.png"
              />
            </vant-flex-component>
          </vant-normal-component>
        </vant-flex-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_9"
        ref="vant_normal_9"
        class="vant_normal_9"
      >
        <vant-text-component
          id="vant_text_8"
          class="vant_text_8"
          ref="vant_text_8"
          text="功能入口"
        />
        <vant-normal-component
          id="vant_normal_10"
          ref="vant_normal_10"
          class="vant_normal_10"
        >
          <vant-cell-component
            id="vant_cell_1"
            class="vant_cell_1"
            cellText="责任区域"
            icon="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8307991545643042.png"
            imgHeight="24"
            imgWidth="24"
            iconMarginRight="12"
          />
          <vant-cell-component
            id="vant_cell_2"
            class="vant_cell_2"
            cellText="培训记录"
            icon="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8307991570808866.png"
            imgHeight="24"
            imgWidth="24"
            iconMarginRight="12"
          />
          <vant-cell-component
            id="vant_cell_3"
            class="vant_cell_3"
            cellText="考核成绩"
            icon="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8307990874554402.png"
            imgHeight="24"
            imgWidth="24"
            iconMarginRight="12"
          />
          <vant-cell-component
            id="vant_cell_4"
            class="vant_cell_4"
            cellText="消息中心"
            icon="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8307991545643042.png"
            imgHeight="24"
            imgWidth="24"
            iconMarginRight="12"
          />
        </vant-normal-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_11"
        ref="vant_normal_11"
        class="vant_normal_11"
      >
        <vant-text-component
          id="vant_text_9"
          class="vant_text_9"
          ref="vant_text_9"
          text="最新消息"
        />
        <div id="vant_list_1" class="vant_list_1 list-render-box">
          <van-pull-refresh
            v-model="vantList1Refreshing"
            @refresh="vantList1OnRefresh"
          >
            <van-list
              v-model:loading="vantList1Loading"
              :finished="vantList1Finished"
              :immediate-check="false"
              :offset="0"
              finished-text="没有更多了"
              @load="vantList1OnLoad"
            >
              <van-cell>
                <vant-normal-component
                  id="vant_normal_12"
                  ref="vant_normal_12"
                  class="vant_normal_12"
                >
                  <vant-flex-component
                    id="vant_flex_5"
                    ref="vant_flex_5"
                    class="vant_flex_5"
                  >
                    <vant-normal-component
                      id="vant_normal_13"
                      ref="vant_normal_13"
                      class="vant_normal_13"
                    >
                      <vant-flex-component
                        id="vant_flex_6"
                        ref="vant_flex_6"
                        class="vant_flex_6"
                      >
                        <vant-text-component
                          id="vant_text_10"
                          class="vant_text_10"
                          ref="vant_text_10"
                          text="安全检查通知"
                        />
                        <vant-text-component
                          id="vant_text_11"
                          class="vant_text_11"
                          ref="vant_text_11"
                          text="10:30"
                        />
                      </vant-flex-component>
                      <vant-text-component
                        id="vant_text_12"
                        class="vant_text_12"
                        ref="vant_text_12"
                        text="请于今日下午3点前完成A区域的安全隐患排查工作，确保所有设备正常运行。"
                        :isMultLine="true"
                        :lineClamp="2"
                      />
                      <vant-flex-component
                        id="vant_flex_7"
                        ref="vant_flex_7"
                        class="vant_flex_7"
                      >
                        <vant-tag-component
                          id="vant_tag_1"
                          class="vant_tag_1"
                          ref="vant_tag_1"
                          size="small"
                          type="danger"
                          tagName="未读"
                        />
                        <vant-button-component
                          id="vant_button_1"
                          class="vant_button_1"
                          ref="vant_button_1"
                          size="mini"
                          buttonText="标记已读"
                        />
                        <vant-button-component
                          id="vant_button_2"
                          class="vant_button_2"
                          ref="vant_button_2"
                          size="mini"
                          type="default"
                          buttonText="删除"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_14"
                  ref="vant_normal_14"
                  class="vant_normal_14"
                >
                  <vant-flex-component
                    id="vant_flex_8"
                    ref="vant_flex_8"
                    class="vant_flex_8"
                  >
                    <vant-normal-component
                      id="vant_normal_15"
                      ref="vant_normal_15"
                      class="vant_normal_15"
                    >
                      <vant-flex-component
                        id="vant_flex_9"
                        ref="vant_flex_9"
                        class="vant_flex_9"
                      >
                        <vant-text-component
                          id="vant_text_13"
                          class="vant_text_13"
                          ref="vant_text_13"
                          text="培训提醒"
                        />
                        <vant-text-component
                          id="vant_text_14"
                          class="vant_text_14"
                          ref="vant_text_14"
                          text="昨天"
                        />
                      </vant-flex-component>
                      <vant-text-component
                        id="vant_text_15"
                        class="vant_text_15"
                        ref="vant_text_15"
                        text="消防安全培训将于明天上午9点在培训中心举行，请准时参加。"
                        :isMultLine="true"
                        :lineClamp="2"
                      />
                      <vant-flex-component
                        id="vant_flex_10"
                        ref="vant_flex_10"
                        class="vant_flex_10"
                      >
                        <vant-tag-component
                          id="vant_tag_2"
                          class="vant_tag_2"
                          ref="vant_tag_2"
                          size="small"
                          type="success"
                          tagName="已读"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_16"
                  ref="vant_normal_16"
                  class="vant_normal_16"
                >
                  <vant-flex-component
                    id="vant_flex_11"
                    ref="vant_flex_11"
                    class="vant_flex_11"
                  >
                    <vant-normal-component
                      id="vant_normal_17"
                      ref="vant_normal_17"
                      class="vant_normal_17"
                    >
                      <vant-flex-component
                        id="vant_flex_12"
                        ref="vant_flex_12"
                        class="vant_flex_12"
                      >
                        <vant-text-component
                          id="vant_text_16"
                          class="vant_text_16"
                          ref="vant_text_16"
                          text="考核成绩发布"
                        />
                        <vant-text-component
                          id="vant_text_17"
                          class="vant_text_17"
                          ref="vant_text_17"
                          text="2天前"
                        />
                      </vant-flex-component>
                      <vant-text-component
                        id="vant_text_18"
                        class="vant_text_18"
                        ref="vant_text_18"
                        text="本月安全考核成绩已发布，您的成绩为95分，排名第二。"
                        :isMultLine="true"
                        :lineClamp="2"
                      />
                      <vant-flex-component
                        id="vant_flex_13"
                        ref="vant_flex_13"
                        class="vant_flex_13"
                      >
                        <vant-tag-component
                          id="vant_tag_3"
                          class="vant_tag_3"
                          ref="vant_tag_3"
                          size="small"
                          type="success"
                          tagName="已读"
                        />
                      </vant-flex-component>
                    </vant-normal-component>
                  </vant-flex-component>
                </vant-normal-component>
              </van-cell>
            </van-list>
          </van-pull-refresh>
        </div>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_19"
        ref="vant_normal_19"
        class="vant_normal_19"
      >
        <vant-flex-component
          id="vant_flex_14"
          ref="vant_flex_14"
          class="vant_flex_14"
        >
          <vant-button-component
            id="vant_button_3"
            class="vant_button_3"
            ref="vant_button_3"
            size="normal"
            type="default"
            buttonText="设置"
          />
          <vant-button-component
            id="vant_button_4"
            class="vant_button_4"
            ref="vant_button_4"
            size="normal"
            type="danger"
            buttonText="退出登录"
          />
        </vant-flex-component>
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./PersonalCenter";
import mixinConfig from "./PersonalCenterConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "PersonalCenter",
  components: {},
  data() {
    return {
      modelOption: {},
      vantList1Refreshing: false,
      vantList1Loading: false,
      vantList1Finished: false,
      vantList1ListData: [],
      vantList1PageNumber: 1,
      vantList1PageSize: 5,
      vantList1TotalPages: 0,
    };
  },
  created() {},
  watch: {},
  mounted() {
    this.initData();
  },
  methods: {
    async initData() {
      this.vantList1OnRefresh();
    },
    vantList1OnLoad() {
      if (this.vantList1Refreshing) {
        this.vantList1Refreshing = false;
      }
      this.vantList1Loading = false;
      this.vantList1Finished = true;
    },
    vantList1OnRefresh() {
      this.vantList1Finished = false;
      this.vantList1Loading = true;
      this.vantList1OnLoad();
    },
  },
};
</script>
<style lang="less" scoped>
.vant_page_1 {
  position: relative;
  overflow: auto;
  background-color: rgba(244, 245, 247, 1);
  box-sizing: border-box;
  overflow: auto;
  .vant_normal_1 {
    background-color: rgba(244, 245, 247, 1);
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .vant_normal_2 {
      width: 100%;
      padding: 16px;
      box-sizing: border-box;
      background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
      .vant_flex_1 {
        box-sizing: border-box;
        align-items: center;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        .vant_image_1 {
          margin-right: 12px;
          margin: 0px 12px 0px 0px;
          border-radius: 50%;
          width: 60px;
          box-sizing: border-box;
          height: 60px;
        }
        .vant_normal_3 {
          flex: 1;
          box-sizing: border-box;
          .vant_text_1 {
            margin: 0px 0px 4px 0px;
            color: #333;
            display: flex;
            box-sizing: border-box;
            font-size: 18px;
            margin-bottom: 4px;
            font-weight: bold;
          }
          .vant_text_2 {
            font-size: 14px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
        }
      }
    }
    .vant_normal_4 {
      width: 100%;
      padding: 16px;
      box-sizing: border-box;
      .vant_text_3 {
        margin: 0px 0px 12px 0px;
        color: #333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 12px;
        font-weight: bold;
      }
      .vant_flex_2 {
        box-sizing: border-box;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        gap: 12px;
        .vant_normal_5 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          .vant_flex_3 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: space-between;
            display: flex;
            .vant_normal_6 {
              box-sizing: border-box;
              .vant_text_4 {
                font-size: 24px;
                box-sizing: border-box;
                color: #2c7a2c;
                font-weight: bold;
                display: flex;
              }
              .vant_text_5 {
                margin: 4px 0px 0px 0px;
                color: #666;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-top: 4px;
              }
            }
            .vant_image_2 {
              width: 40px;
              box-sizing: border-box;
              height: 40px;
            }
          }
        }
        .vant_normal_7 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 8px;
          flex: 1;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          .vant_flex_4 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: space-between;
            display: flex;
            .vant_normal_8 {
              box-sizing: border-box;
              .vant_text_6 {
                font-size: 24px;
                box-sizing: border-box;
                color: #6b46c1;
                font-weight: bold;
                display: flex;
              }
              .vant_text_7 {
                margin: 4px 0px 0px 0px;
                color: #666;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-top: 4px;
              }
            }
            .vant_image_3 {
              width: 40px;
              box-sizing: border-box;
              height: 40px;
            }
          }
        }
      }
    }
    .vant_normal_9 {
      width: 100%;
      padding: 0 16px 16px;
      box-sizing: border-box;
      .vant_text_8 {
        margin: 0px 0px 12px 0px;
        color: #333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 12px;
        font-weight: bold;
      }
      .vant_normal_10 {
        overflow-x: hidden;
        overflow-y: hidden;
        overflow: hidden;
        border-radius: 8px;
        background: #fff;
        box-sizing: border-box;
        .vant_cell_1 {
          box-sizing: border-box;
        }
        .vant_cell_2 {
          box-sizing: border-box;
        }
        .vant_cell_3 {
          box-sizing: border-box;
        }
        .vant_cell_4 {
          box-sizing: border-box;
        }
      }
    }
    .vant_normal_11 {
      width: 100%;
      padding: 0 16px 16px;
      box-sizing: border-box;
      .vant_text_9 {
        margin: 0px 0px 12px 0px;
        color: #333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 12px;
        font-weight: bold;
      }
      .vant_list_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        .vant_normal_12 {
          padding: 12px;
          margin: 0px 0px 8px 0px;
          border-radius: 8px;
          background: #fff;
          box-sizing: border-box;
          margin-bottom: 8px;
          .vant_flex_5 {
            box-sizing: border-box;
            align-items: flex-start;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_normal_13 {
              flex: 1;
              box-sizing: border-box;
              .vant_flex_6 {
                margin: 0px 0px 8px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .vant_text_10 {
                  color: #333;
                  flex: 1;
                  display: flex;
                  box-sizing: border-box;
                  font-size: 14px;
                  font-weight: bold;
                }
                .vant_text_11 {
                  margin: 0px 0px 0px 8px;
                  color: #999;
                  display: flex;
                  font-size: 12px;
                  box-sizing: border-box;
                  margin-left: 8px;
                }
              }
              .vant_text_12 {
                font-size: 13px;
                line-height: 1.4;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_flex_7 {
                margin: 8px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                gap: 8px;
                box-sizing: border-box;
                justify-content: flex-start;
                margin-top: 8px;
                .vant_tag_1 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
                .vant_button_1 {
                  box-sizing: border-box;
                  position: relative;
                }
                .vant_button_2 {
                  box-sizing: border-box;
                  position: relative;
                }
              }
            }
          }
        }
        .vant_normal_14 {
          padding: 12px;
          margin: 0px 0px 8px 0px;
          border-radius: 8px;
          background: #fff;
          box-sizing: border-box;
          margin-bottom: 8px;
          .vant_flex_8 {
            box-sizing: border-box;
            align-items: flex-start;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_normal_15 {
              flex: 1;
              box-sizing: border-box;
              .vant_flex_9 {
                margin: 0px 0px 8px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .vant_text_13 {
                  color: #333;
                  flex: 1;
                  display: flex;
                  box-sizing: border-box;
                  font-size: 14px;
                  font-weight: bold;
                }
                .vant_text_14 {
                  margin: 0px 0px 0px 8px;
                  color: #999;
                  display: flex;
                  font-size: 12px;
                  box-sizing: border-box;
                  margin-left: 8px;
                }
              }
              .vant_text_15 {
                font-size: 13px;
                line-height: 1.4;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_flex_10 {
                margin: 8px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                gap: 8px;
                box-sizing: border-box;
                justify-content: flex-start;
                margin-top: 8px;
                .vant_tag_2 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
            }
          }
        }
        .vant_normal_16 {
          padding: 12px;
          margin: 0px 0px 8px 0px;
          border-radius: 8px;
          background: #fff;
          box-sizing: border-box;
          margin-bottom: 8px;
          .vant_flex_11 {
            box-sizing: border-box;
            align-items: flex-start;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_normal_17 {
              flex: 1;
              box-sizing: border-box;
              .vant_flex_12 {
                margin: 0px 0px 8px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .vant_text_16 {
                  color: #333;
                  flex: 1;
                  display: flex;
                  box-sizing: border-box;
                  font-size: 14px;
                  font-weight: bold;
                }
                .vant_text_17 {
                  margin: 0px 0px 0px 8px;
                  color: #999;
                  display: flex;
                  font-size: 12px;
                  box-sizing: border-box;
                  margin-left: 8px;
                }
              }
              .vant_text_18 {
                font-size: 13px;
                line-height: 1.4;
                box-sizing: border-box;
                color: #666;
                display: flex;
              }
              .vant_flex_13 {
                margin: 8px 0px 0px 0px;
                flex-wrap: nowrap;
                display: flex;
                gap: 8px;
                box-sizing: border-box;
                justify-content: flex-start;
                margin-top: 8px;
                .vant_tag_3 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
            }
          }
        }
      }
    }
    .vant_normal_19 {
      width: 100%;
      padding: 16px;
      box-sizing: border-box;
      background: #fff;
      .vant_flex_14 {
        box-sizing: border-box;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        gap: 12px;
        .vant_button_3 {
          box-sizing: border-box;
          position: relative;
          flex: 1;
        }
        .vant_button_4 {
          box-sizing: border-box;
          position: relative;
          flex: 1;
        }
      }
    }
  }
}
</style>
