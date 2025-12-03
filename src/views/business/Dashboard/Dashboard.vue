<template>
  <div id="vant_page_1" class="vant_page_1">
    <vant-normal-component
      id="vant_normal_1"
      ref="vant_normal_1"
      class="vant_normal_1"
    >
      <vant-navbar-component
        id="vant_navbar_1"
        class="vant_navbar_1"
        title="安全总览"
        leftText=""
        rightText="消息"
        :leftArrow="false"
        :border="true"
      />
      <vant-normal-component
        id="vant_normal_2"
        ref="vant_normal_2"
        class="vant_normal_2"
      >
        <vant-text-component
          id="vant_text_1"
          class="vant_text_1"
          ref="vant_text_1"
          text="火警等级"
        />
        <vant-flex-component
          id="vant_flex_1"
          ref="vant_flex_1"
          class="vant_flex_1"
        >
          <vant-flex-component
            id="vant_flex_2"
            ref="vant_flex_2"
            class="vant_flex_2"
          >
            <vant-circle-component
              id="vant_circle_1"
              class="vant_circle_1"
              :currentRateData="75"
              size="80px"
              color="#ff6b6b"
              layerColor="white"
              fill="none"
            />
            <vant-normal-component
              id="vant_normal_3"
              ref="vant_normal_3"
              class="vant_normal_3"
            >
              <vant-text-component
                id="vant_text_2"
                class="vant_text_2"
                ref="vant_text_2"
                text="警告"
              />
              <vant-text-component
                id="vant_text_3"
                class="vant_text_3"
                ref="vant_text_3"
                text="需要立即关注"
              />
            </vant-normal-component>
          </vant-flex-component>
          <vant-button-component
            id="vant_button_1"
            class="vant_button_1"
            ref="vant_button_1"
            size="small"
            type="danger"
            buttonText="查看详情"
            icon="warning-o"
          />
        </vant-flex-component>
      </vant-normal-component>
      <vant-flex-component
        id="vant_flex_3"
        ref="vant_flex_3"
        class="vant_flex_3"
      >
        <vant-normal-component
          id="vant_normal_4"
          ref="vant_normal_4"
          class="vant_normal_4"
        >
          <vant-image-component
            id="vant_image_1"
            class="vant_image_1"
            ref="vant_image_1"
            src="8307991570808866.png"
          />
          <vant-text-component
            id="vant_text_4"
            class="vant_text_4"
            ref="vant_text_4"
            text="今日隐患"
          />
          <vant-text-component
            id="vant_text_5"
            class="vant_text_5"
            ref="vant_text_5"
            text="12"
          />
        </vant-normal-component>
        <vant-normal-component
          id="vant_normal_5"
          ref="vant_normal_5"
          class="vant_normal_5"
        >
          <vant-image-component
            id="vant_image_2"
            class="vant_image_2"
            ref="vant_image_2"
            src="8307991545643042.png"
          />
          <vant-text-component
            id="vant_text_6"
            class="vant_text_6"
            ref="vant_text_6"
            text="未整改"
          />
          <vant-text-component
            id="vant_text_7"
            class="vant_text_7"
            ref="vant_text_7"
            text="8"
          />
        </vant-normal-component>
      </vant-flex-component>
      <vant-flex-component
        id="vant_flex_4"
        ref="vant_flex_4"
        class="vant_flex_4"
      >
        <vant-normal-component
          id="vant_normal_6"
          ref="vant_normal_6"
          class="vant_normal_6"
        >
          <vant-image-component
            id="vant_image_3"
            class="vant_image_3"
            ref="vant_image_3"
            src="8307990874554402.png"
          />
          <vant-text-component
            id="vant_text_8"
            class="vant_text_8"
            ref="vant_text_8"
            text="应急演练"
          />
          <vant-text-component
            id="vant_text_9"
            class="vant_text_9"
            ref="vant_text_9"
            text="3次"
          />
        </vant-normal-component>
        <vant-normal-component
          id="vant_normal_7"
          ref="vant_normal_7"
          class="vant_normal_7"
        >
          <vant-image-component
            id="vant_image_4"
            class="vant_image_4"
            ref="vant_image_4"
            src="8307991570808866.png"
          />
          <vant-text-component
            id="vant_text_10"
            class="vant_text_10"
            ref="vant_text_10"
            text="在线设备"
          />
          <vant-text-component
            id="vant_text_11"
            class="vant_text_11"
            ref="vant_text_11"
            text="156"
          />
        </vant-normal-component>
      </vant-flex-component>
      <vant-normal-component
        id="vant_normal_8"
        ref="vant_normal_8"
        class="vant_normal_8"
      >
        <vant-text-component
          id="vant_text_12"
          class="vant_text_12"
          ref="vant_text_12"
          text="隐患分布"
        />
        <vant-custom-1 class="vant_custom_1" />
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_9"
        ref="vant_normal_9"
        class="vant_normal_9"
      >
        <vant-text-component
          id="vant_text_13"
          class="vant_text_13"
          ref="vant_text_13"
          text="预警信息"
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
                <vant-flex-component
                  id="vant_flex_5"
                  ref="vant_flex_5"
                  class="vant_flex_5"
                >
                  <vant-normal-component
                    id="vant_normal_10"
                    ref="vant_normal_10"
                    class="vant_normal_10"
                  >
                    <vant-flex-component
                      id="vant_flex_6"
                      ref="vant_flex_6"
                      class="vant_flex_6"
                    >
                      <vant-tag-component
                        id="vant_tag_1"
                        class="vant_tag_1"
                        ref="vant_tag_1"
                        type="danger"
                        tagName="紧急"
                      />
                      <vant-text-component
                        id="vant_text_14"
                        class="vant_text_14"
                        ref="vant_text_14"
                        text="消防栓压力异常"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_15"
                      class="vant_text_15"
                      ref="vant_text_15"
                      text="2024-01-15 14:30"
                    />
                  </vant-normal-component>
                  <vant-image-component
                    id="vant_image_5"
                    class="vant_image_5"
                    ref="vant_image_5"
                    src="8305631756812323.png"
                  />
                </vant-flex-component>
                <vant-flex-component
                  id="vant_flex_7"
                  ref="vant_flex_7"
                  class="vant_flex_7"
                >
                  <vant-normal-component
                    id="vant_normal_11"
                    ref="vant_normal_11"
                    class="vant_normal_11"
                  >
                    <vant-flex-component
                      id="vant_flex_8"
                      ref="vant_flex_8"
                      class="vant_flex_8"
                    >
                      <vant-tag-component
                        id="vant_tag_2"
                        class="vant_tag_2"
                        ref="vant_tag_2"
                        type="warning"
                        tagName="警告"
                      />
                      <vant-text-component
                        id="vant_text_16"
                        class="vant_text_16"
                        ref="vant_text_16"
                        text="烟雾传感器报警"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_17"
                      class="vant_text_17"
                      ref="vant_text_17"
                      text="2024-01-15 13:45"
                    />
                  </vant-normal-component>
                  <vant-image-component
                    id="vant_image_6"
                    class="vant_image_6"
                    ref="vant_image_6"
                    src="8305631756812323.png"
                  />
                </vant-flex-component>
                <vant-flex-component
                  id="vant_flex_9"
                  ref="vant_flex_9"
                  class="vant_flex_9"
                >
                  <vant-normal-component
                    id="vant_normal_12"
                    ref="vant_normal_12"
                    class="vant_normal_12"
                  >
                    <vant-flex-component
                      id="vant_flex_10"
                      ref="vant_flex_10"
                      class="vant_flex_10"
                    >
                      <vant-tag-component
                        id="vant_tag_3"
                        class="vant_tag_3"
                        ref="vant_tag_3"
                        tagName="关注"
                      />
                      <vant-text-component
                        id="vant_text_18"
                        class="vant_text_18"
                        ref="vant_text_18"
                        text="安全通道堵塞"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_19"
                      class="vant_text_19"
                      ref="vant_text_19"
                      text="2024-01-15 12:20"
                    />
                  </vant-normal-component>
                  <vant-image-component
                    id="vant_image_7"
                    class="vant_image_7"
                    ref="vant_image_7"
                    src="8305631756812323.png"
                  />
                </vant-flex-component>
                <vant-flex-component
                  id="vant_flex_11"
                  ref="vant_flex_11"
                  class="vant_flex_11"
                >
                  <vant-normal-component
                    id="vant_normal_13"
                    ref="vant_normal_13"
                    class="vant_normal_13"
                  >
                    <vant-flex-component
                      id="vant_flex_12"
                      ref="vant_flex_12"
                      class="vant_flex_12"
                    >
                      <vant-tag-component
                        id="vant_tag_4"
                        class="vant_tag_4"
                        ref="vant_tag_4"
                        type="warning"
                        tagName="警告"
                      />
                      <vant-text-component
                        id="vant_text_20"
                        class="vant_text_20"
                        ref="vant_text_20"
                        text="电气线路老化"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_21"
                      class="vant_text_21"
                      ref="vant_text_21"
                      text="2024-01-15 11:15"
                    />
                  </vant-normal-component>
                  <vant-image-component
                    id="vant_image_8"
                    class="vant_image_8"
                    ref="vant_image_8"
                    src="8305631756812323.png"
                  />
                </vant-flex-component>
                <vant-flex-component
                  id="vant_flex_13"
                  ref="vant_flex_13"
                  class="vant_flex_13"
                >
                  <vant-normal-component
                    id="vant_normal_14"
                    ref="vant_normal_14"
                    class="vant_normal_14"
                  >
                    <vant-flex-component
                      id="vant_flex_14"
                      ref="vant_flex_14"
                      class="vant_flex_14"
                    >
                      <vant-tag-component
                        id="vant_tag_5"
                        class="vant_tag_5"
                        ref="vant_tag_5"
                        tagName="关注"
                      />
                      <vant-text-component
                        id="vant_text_22"
                        class="vant_text_22"
                        ref="vant_text_22"
                        text="灭火器过期"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_23"
                      class="vant_text_23"
                      ref="vant_text_23"
                      text="2024-01-15 10:30"
                    />
                  </vant-normal-component>
                  <vant-image-component
                    id="vant_image_9"
                    class="vant_image_9"
                    ref="vant_image_9"
                    src="8305631756812323.png"
                  />
                </vant-flex-component>
              </van-cell>
            </van-list>
          </van-pull-refresh>
        </div>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_15"
        ref="vant_normal_15"
        class="vant_normal_15"
      >
        <vant-text-component
          id="vant_text_24"
          class="vant_text_24"
          ref="vant_text_24"
          text="应急资源"
        />
        <vant-flex-component
          id="vant_flex_15"
          ref="vant_flex_15"
          class="vant_flex_15"
        >
          <vant-normal-component
            id="vant_normal_16"
            ref="vant_normal_16"
            class="vant_normal_16"
          >
            <vant-text-component
              id="vant_text_25"
              class="vant_text_25"
              ref="vant_text_25"
              text="45"
              rowAlign="center"
            />
            <vant-text-component
              id="vant_text_26"
              class="vant_text_26"
              ref="vant_text_26"
              text="消防栓(个)"
              rowAlign="center"
            />
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_17"
            ref="vant_normal_17"
            class="vant_normal_17"
          >
            <vant-text-component
              id="vant_text_27"
              class="vant_text_27"
              ref="vant_text_27"
              text="28"
              rowAlign="center"
            />
            <vant-text-component
              id="vant_text_28"
              class="vant_text_28"
              ref="vant_text_28"
              text="应急人员(人)"
              rowAlign="center"
            />
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_18"
            ref="vant_normal_18"
            class="vant_normal_18"
          >
            <vant-text-component
              id="vant_text_29"
              class="vant_text_29"
              ref="vant_text_29"
              text="12"
              rowAlign="center"
            />
            <vant-text-component
              id="vant_text_30"
              class="vant_text_30"
              ref="vant_text_30"
              text="灭火器(个)"
              rowAlign="center"
            />
          </vant-normal-component>
        </vant-flex-component>
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./Dashboard";
import mixinConfig from "./DashboardConfig";
import VantCustom1 from "./vantCustomChartComponent/VantCustom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "Dashboard",
  components: {
    VantCustom1,
  },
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
    .vant_navbar_1 {
      background-color: #ffffff;
      box-sizing: border-box;
      height: 46px;
    }
    .vant_normal_2 {
      padding: 16px;
      box-sizing: border-box;
      margin: 12px;
      border-radius: 12px;
      background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
      .vant_text_1 {
        margin: 0px 0px 12px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 18px;
        margin-bottom: 12px;
        font-weight: bold;
      }
      .vant_flex_1 {
        box-sizing: border-box;
        align-items: center;
        flex-wrap: nowrap;
        justify-content: space-between;
        display: flex;
        .vant_flex_2 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .vant_circle_1 {
            box-sizing: border-box;
          }
          .vant_normal_3 {
            margin: 0px 0px 0px 16px;
            box-sizing: border-box;
            margin-left: 16px;
            .vant_text_2 {
              font-size: 24px;
              box-sizing: border-box;
              color: #ff6b6b;
              font-weight: bold;
              display: flex;
            }
            .vant_text_3 {
              margin: 4px 0px 0px 0px;
              color: #666;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-top: 4px;
            }
          }
        }
        .vant_button_1 {
          box-sizing: border-box;
          position: relative;
        }
      }
    }
    .vant_flex_3 {
      margin: 12px;
      flex-wrap: nowrap;
      display: flex;
      gap: 12px;
      box-sizing: border-box;
      justify-content: flex-start;
      .vant_normal_4 {
        padding: 16px;
        box-sizing: border-box;
        border-radius: 12px;
        flex: 1;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        .vant_image_1 {
          width: 32px;
          margin: 0px 0px 8px 0px;
          box-sizing: border-box;
          margin-bottom: 8px;
          height: 32px;
        }
        .vant_text_4 {
          font-size: 14px;
          box-sizing: border-box;
          color: #666;
          display: flex;
        }
        .vant_text_5 {
          margin: 4px 0px 0px 0px;
          color: #333333;
          display: flex;
          box-sizing: border-box;
          font-size: 20px;
          font-weight: bold;
          margin-top: 4px;
        }
      }
      .vant_normal_5 {
        padding: 16px;
        box-sizing: border-box;
        border-radius: 12px;
        flex: 1;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        .vant_image_2 {
          width: 32px;
          margin: 0px 0px 8px 0px;
          box-sizing: border-box;
          margin-bottom: 8px;
          height: 32px;
        }
        .vant_text_6 {
          font-size: 14px;
          box-sizing: border-box;
          color: #666;
          display: flex;
        }
        .vant_text_7 {
          margin: 4px 0px 0px 0px;
          color: #333333;
          display: flex;
          box-sizing: border-box;
          font-size: 20px;
          font-weight: bold;
          margin-top: 4px;
        }
      }
    }
    .vant_flex_4 {
      margin: 0 12px 12px 12px;
      flex-wrap: nowrap;
      display: flex;
      gap: 12px;
      box-sizing: border-box;
      justify-content: flex-start;
      .vant_normal_6 {
        padding: 16px;
        box-sizing: border-box;
        border-radius: 12px;
        flex: 1;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        .vant_image_3 {
          width: 32px;
          margin: 0px 0px 8px 0px;
          box-sizing: border-box;
          margin-bottom: 8px;
          height: 32px;
        }
        .vant_text_8 {
          font-size: 14px;
          box-sizing: border-box;
          color: #666;
          display: flex;
        }
        .vant_text_9 {
          margin: 4px 0px 0px 0px;
          color: #333333;
          display: flex;
          box-sizing: border-box;
          font-size: 20px;
          font-weight: bold;
          margin-top: 4px;
        }
      }
      .vant_normal_7 {
        padding: 16px;
        box-sizing: border-box;
        border-radius: 12px;
        flex: 1;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        .vant_image_4 {
          width: 32px;
          margin: 0px 0px 8px 0px;
          box-sizing: border-box;
          margin-bottom: 8px;
          height: 32px;
        }
        .vant_text_10 {
          font-size: 14px;
          box-sizing: border-box;
          color: #666;
          display: flex;
        }
        .vant_text_11 {
          margin: 4px 0px 0px 0px;
          color: #333333;
          display: flex;
          box-sizing: border-box;
          font-size: 20px;
          font-weight: bold;
          margin-top: 4px;
        }
      }
    }
    .vant_normal_8 {
      padding: 16px;
      box-sizing: border-box;
      background-color: #ffffff;
      margin: 12px;
      border-radius: 12px;
      .vant_text_12 {
        margin: 0px 0px 16px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 16px;
        font-weight: bold;
      }
      .vant_custom_1 {
        width: 100%;
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        height: 200px;
      }
    }
    .vant_normal_9 {
      padding: 16px;
      box-sizing: border-box;
      background-color: #ffffff;
      margin: 12px;
      border-radius: 12px;
      .vant_text_13 {
        margin: 0px 0px 16px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 16px;
        font-weight: bold;
      }
      .vant_list_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        .vant_flex_5 {
          padding: 12px 0;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          border-bottom: 1px solid #f0f0f0;
          justify-content: flex-start;
          .vant_normal_10 {
            flex: 1;
            box-sizing: border-box;
            .vant_flex_6 {
              margin: 0px 0px 4px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: flex-start;
              .vant_tag_1 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
                display: inline-flex;
              }
              .vant_text_14 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
            }
            .vant_text_15 {
              font-size: 12px;
              box-sizing: border-box;
              color: #999;
              display: flex;
            }
          }
          .vant_image_5 {
            width: 40px;
            box-sizing: border-box;
            border-radius: 6px;
            height: 40px;
          }
        }
        .vant_flex_7 {
          padding: 12px 0;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          border-bottom: 1px solid #f0f0f0;
          justify-content: flex-start;
          .vant_normal_11 {
            flex: 1;
            box-sizing: border-box;
            .vant_flex_8 {
              margin: 0px 0px 4px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: flex-start;
              .vant_tag_2 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
                display: inline-flex;
              }
              .vant_text_16 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
            }
            .vant_text_17 {
              font-size: 12px;
              box-sizing: border-box;
              color: #999;
              display: flex;
            }
          }
          .vant_image_6 {
            width: 40px;
            box-sizing: border-box;
            border-radius: 6px;
            height: 40px;
          }
        }
        .vant_flex_9 {
          padding: 12px 0;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          border-bottom: 1px solid #f0f0f0;
          justify-content: flex-start;
          .vant_normal_12 {
            flex: 1;
            box-sizing: border-box;
            .vant_flex_10 {
              margin: 0px 0px 4px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: flex-start;
              .vant_tag_3 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
                display: inline-flex;
              }
              .vant_text_18 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
            }
            .vant_text_19 {
              font-size: 12px;
              box-sizing: border-box;
              color: #999;
              display: flex;
            }
          }
          .vant_image_7 {
            width: 40px;
            box-sizing: border-box;
            border-radius: 6px;
            height: 40px;
          }
        }
        .vant_flex_11 {
          padding: 12px 0;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          border-bottom: 1px solid #f0f0f0;
          justify-content: flex-start;
          .vant_normal_13 {
            flex: 1;
            box-sizing: border-box;
            .vant_flex_12 {
              margin: 0px 0px 4px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: flex-start;
              .vant_tag_4 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
                display: inline-flex;
              }
              .vant_text_20 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
            }
            .vant_text_21 {
              font-size: 12px;
              box-sizing: border-box;
              color: #999;
              display: flex;
            }
          }
          .vant_image_8 {
            width: 40px;
            box-sizing: border-box;
            border-radius: 6px;
            height: 40px;
          }
        }
        .vant_flex_13 {
          padding: 12px 0;
          box-sizing: border-box;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .vant_normal_14 {
            flex: 1;
            box-sizing: border-box;
            .vant_flex_14 {
              margin: 0px 0px 4px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 4px;
              justify-content: flex-start;
              .vant_tag_5 {
                margin-right: 8px;
                margin: 0px 8px 0px 0px;
                box-sizing: border-box;
                display: inline-flex;
              }
              .vant_text_22 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333333;
                font-weight: bold;
                display: flex;
              }
            }
            .vant_text_23 {
              font-size: 12px;
              box-sizing: border-box;
              color: #999;
              display: flex;
            }
          }
          .vant_image_9 {
            width: 40px;
            box-sizing: border-box;
            border-radius: 6px;
            height: 40px;
          }
        }
      }
    }
    .vant_normal_15 {
      padding: 16px;
      box-sizing: border-box;
      background-color: #ffffff;
      margin: 12px;
      border-radius: 12px;
      .vant_text_24 {
        margin: 0px 0px 16px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        margin-bottom: 16px;
        font-weight: bold;
      }
      .vant_flex_15 {
        box-sizing: border-box;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        gap: 12px;
        .vant_normal_16 {
          padding: 12px;
          border-radius: 8px;
          text-align: center;
          flex: 1;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          box-sizing: border-box;
          .vant_text_25 {
            font-size: 24px;
            box-sizing: border-box;
            color: #333333;
            font-weight: bold;
            display: flex;
          }
          .vant_text_26 {
            margin: 4px 0px 0px 0px;
            color: #666;
            display: flex;
            font-size: 12px;
            box-sizing: border-box;
            margin-top: 4px;
          }
        }
        .vant_normal_17 {
          padding: 12px;
          border-radius: 8px;
          text-align: center;
          flex: 1;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          box-sizing: border-box;
          .vant_text_27 {
            font-size: 24px;
            box-sizing: border-box;
            color: #333333;
            font-weight: bold;
            display: flex;
          }
          .vant_text_28 {
            margin: 4px 0px 0px 0px;
            color: #666;
            display: flex;
            font-size: 12px;
            box-sizing: border-box;
            margin-top: 4px;
          }
        }
        .vant_normal_18 {
          padding: 12px;
          border-radius: 8px;
          text-align: center;
          flex: 1;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          box-sizing: border-box;
          .vant_text_29 {
            font-size: 24px;
            box-sizing: border-box;
            color: #333333;
            font-weight: bold;
            display: flex;
          }
          .vant_text_30 {
            margin: 4px 0px 0px 0px;
            color: #666;
            display: flex;
            font-size: 12px;
            box-sizing: border-box;
            margin-top: 4px;
          }
        }
      }
    }
  }
}
</style>
