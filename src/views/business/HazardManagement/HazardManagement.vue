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
        title="隐患排查"
        leftText=""
        rightText=""
        :leftArrow="false"
        :border="true"
      />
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
          <vant-flex-component
            id="vant_flex_2"
            ref="vant_flex_2"
            class="vant_flex_2"
          >
            <vant-image-component
              id="vant_image_1"
              class="vant_image_1"
              ref="vant_image_1"
              fit="cover"
              src="8307991570808866.png"
            />
            <vant-text-component
              id="vant_text_1"
              class="vant_text_1"
              ref="vant_text_1"
              text="安全检查"
              rowAlign="center"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_3"
            ref="vant_flex_3"
            class="vant_flex_3"
          >
            <vant-image-component
              id="vant_image_2"
              class="vant_image_2"
              ref="vant_image_2"
              fit="cover"
              src="8307991545643042.png"
            />
            <vant-text-component
              id="vant_text_2"
              class="vant_text_2"
              ref="vant_text_2"
              text="隐患上报"
              rowAlign="center"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_4"
            ref="vant_flex_4"
            class="vant_flex_4"
          >
            <vant-image-component
              id="vant_image_3"
              class="vant_image_3"
              ref="vant_image_3"
              fit="cover"
              src="8307990874554402.png"
            />
            <vant-text-component
              id="vant_text_3"
              class="vant_text_3"
              ref="vant_text_3"
              text="整改任务"
              rowAlign="center"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_5"
            ref="vant_flex_5"
            class="vant_flex_5"
          >
            <vant-image-component
              id="vant_image_4"
              class="vant_image_4"
              ref="vant_image_4"
              fit="cover"
              src="8307991570808866.png"
            />
            <vant-text-component
              id="vant_text_4"
              class="vant_text_4"
              ref="vant_text_4"
              text="复查验收"
              rowAlign="center"
            />
          </vant-flex-component>
          <vant-flex-component
            id="vant_flex_6"
            ref="vant_flex_6"
            class="vant_flex_6"
          >
            <vant-image-component
              id="vant_image_5"
              class="vant_image_5"
              ref="vant_image_5"
              fit="cover"
              src="8307991545643042.png"
            />
            <vant-text-component
              id="vant_text_5"
              class="vant_text_5"
              ref="vant_text_5"
              text="隐患统计"
              rowAlign="center"
            />
          </vant-flex-component>
        </vant-flex-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_3"
        ref="vant_normal_3"
        class="vant_normal_3"
      >
        <vant-text-component
          id="vant_text_6"
          class="vant_text_6"
          ref="vant_text_6"
          text="整改任务"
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
                  id="vant_normal_4"
                  ref="vant_normal_4"
                  class="vant_normal_4"
                >
                  <vant-flex-component
                    id="vant_flex_7"
                    ref="vant_flex_7"
                    class="vant_flex_7"
                  >
                    <vant-text-component
                      id="vant_text_7"
                      class="vant_text_7"
                      ref="vant_text_7"
                      text="电气线路老化隐患整改"
                    />
                    <vant-tag-component
                      id="vant_tag_1"
                      class="vant_tag_1"
                      ref="vant_tag_1"
                      type="warning"
                      tagName="处理中"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_8"
                    ref="vant_flex_8"
                    class="vant_flex_8"
                  >
                    <vant-text-component
                      id="vant_text_8"
                      class="vant_text_8"
                      ref="vant_text_8"
                      text="位置：A栋3楼配电室"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_9"
                    ref="vant_flex_9"
                    class="vant_flex_9"
                  >
                    <vant-text-component
                      id="vant_text_9"
                      class="vant_text_9"
                      ref="vant_text_9"
                      text="截止时间：2024-12-25"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_10"
                    ref="vant_flex_10"
                    class="vant_flex_10"
                  >
                    <vant-button-component
                      id="vant_button_1"
                      class="vant_button_1"
                      ref="vant_button_1"
                      size="small"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_5"
                  ref="vant_normal_5"
                  class="vant_normal_5"
                >
                  <vant-flex-component
                    id="vant_flex_11"
                    ref="vant_flex_11"
                    class="vant_flex_11"
                  >
                    <vant-text-component
                      id="vant_text_10"
                      class="vant_text_10"
                      ref="vant_text_10"
                      text="消防通道堵塞整改"
                    />
                    <vant-tag-component
                      id="vant_tag_2"
                      class="vant_tag_2"
                      ref="vant_tag_2"
                      type="danger"
                      tagName="待处理"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_12"
                    ref="vant_flex_12"
                    class="vant_flex_12"
                  >
                    <vant-text-component
                      id="vant_text_11"
                      class="vant_text_11"
                      ref="vant_text_11"
                      text="位置：B栋2楼走廊"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_13"
                    ref="vant_flex_13"
                    class="vant_flex_13"
                  >
                    <vant-text-component
                      id="vant_text_12"
                      class="vant_text_12"
                      ref="vant_text_12"
                      text="截止时间：2024-12-20"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_14"
                    ref="vant_flex_14"
                    class="vant_flex_14"
                  >
                    <vant-button-component
                      id="vant_button_2"
                      class="vant_button_2"
                      ref="vant_button_2"
                      size="small"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_6"
                  ref="vant_normal_6"
                  class="vant_normal_6"
                >
                  <vant-flex-component
                    id="vant_flex_15"
                    ref="vant_flex_15"
                    class="vant_flex_15"
                  >
                    <vant-text-component
                      id="vant_text_13"
                      class="vant_text_13"
                      ref="vant_text_13"
                      text="安全防护设施缺失整改"
                    />
                    <vant-tag-component
                      id="vant_tag_3"
                      class="vant_tag_3"
                      ref="vant_tag_3"
                      type="success"
                      tagName="待复查"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_16"
                    ref="vant_flex_16"
                    class="vant_flex_16"
                  >
                    <vant-text-component
                      id="vant_text_14"
                      class="vant_text_14"
                      ref="vant_text_14"
                      text="位置：C栋1楼车间"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_17"
                    ref="vant_flex_17"
                    class="vant_flex_17"
                  >
                    <vant-text-component
                      id="vant_text_15"
                      class="vant_text_15"
                      ref="vant_text_15"
                      text="截止时间：2024-12-22"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_18"
                    ref="vant_flex_18"
                    class="vant_flex_18"
                  >
                    <vant-button-component
                      id="vant_button_3"
                      class="vant_button_3"
                      ref="vant_button_3"
                      size="small"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_7"
                  ref="vant_normal_7"
                  class="vant_normal_7"
                >
                  <vant-flex-component
                    id="vant_flex_19"
                    ref="vant_flex_19"
                    class="vant_flex_19"
                  >
                    <vant-text-component
                      id="vant_text_16"
                      class="vant_text_16"
                      ref="vant_text_16"
                      text="化学品存储不规范整改"
                    />
                    <vant-tag-component
                      id="vant_tag_4"
                      class="vant_tag_4"
                      ref="vant_tag_4"
                      tagName="已完成"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_20"
                    ref="vant_flex_20"
                    class="vant_flex_20"
                  >
                    <vant-text-component
                      id="vant_text_17"
                      class="vant_text_17"
                      ref="vant_text_17"
                      text="位置：D栋地下室仓库"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_21"
                    ref="vant_flex_21"
                    class="vant_flex_21"
                  >
                    <vant-text-component
                      id="vant_text_18"
                      class="vant_text_18"
                      ref="vant_text_18"
                      text="截止时间：2024-12-18"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_22"
                    ref="vant_flex_22"
                    class="vant_flex_22"
                  >
                    <vant-button-component
                      id="vant_button_4"
                      class="vant_button_4"
                      ref="vant_button_4"
                      size="small"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_8"
                  ref="vant_normal_8"
                  class="vant_normal_8"
                >
                  <vant-flex-component
                    id="vant_flex_23"
                    ref="vant_flex_23"
                    class="vant_flex_23"
                  >
                    <vant-text-component
                      id="vant_text_19"
                      class="vant_text_19"
                      ref="vant_text_19"
                      text="应急照明设备故障整改"
                    />
                    <vant-tag-component
                      id="vant_tag_5"
                      class="vant_tag_5"
                      ref="vant_tag_5"
                      type="warning"
                      tagName="处理中"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_24"
                    ref="vant_flex_24"
                    class="vant_flex_24"
                  >
                    <vant-text-component
                      id="vant_text_20"
                      class="vant_text_20"
                      ref="vant_text_20"
                      text="位置：E栋4楼办公区"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_25"
                    ref="vant_flex_25"
                    class="vant_flex_25"
                  >
                    <vant-text-component
                      id="vant_text_21"
                      class="vant_text_21"
                      ref="vant_text_21"
                      text="截止时间：2024-12-28"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_26"
                    ref="vant_flex_26"
                    class="vant_flex_26"
                  >
                    <vant-button-component
                      id="vant_button_5"
                      class="vant_button_5"
                      ref="vant_button_5"
                      size="small"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
              </van-cell>
            </van-list>
          </van-pull-refresh>
        </div>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_9"
        ref="vant_normal_9"
        class="vant_normal_9"
      >
        <vant-button-component
          id="vant_button_6"
          class="vant_button_6"
          ref="vant_button_6"
          size="normal"
          :round="true"
          buttonText=""
          icon="plus"
        />
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./HazardManagement";
import mixinConfig from "./HazardManagementConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "HazardManagement",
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
    .vant_navbar_1 {
      background-color: #ffffff;
      box-sizing: border-box;
      height: 46px;
    }
    .vant_normal_2 {
      padding: 16px;
      background-color: #ffffff;
      margin: 12px 12px 12px 12px;
      box-sizing: border-box;
      .vant_flex_1 {
        box-sizing: border-box;
        flex-wrap: wrap;
        justify-content: flex-start;
        display: flex;
        gap: 16px;
        .vant_flex_2 {
          padding: 16px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex-direction: column;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          display: flex;
          width: calc(50% - 8px);
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_1 {
            width: 40px;
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            height: 40px;
          }
          .vant_text_1 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
        .vant_flex_3 {
          padding: 16px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex-direction: column;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          display: flex;
          width: calc(50% - 8px);
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_2 {
            width: 40px;
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            height: 40px;
          }
          .vant_text_2 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
        .vant_flex_4 {
          padding: 16px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex-direction: column;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          display: flex;
          width: calc(50% - 8px);
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_3 {
            width: 40px;
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            height: 40px;
          }
          .vant_text_3 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
        .vant_flex_5 {
          padding: 16px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex-direction: column;
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          display: flex;
          width: calc(50% - 8px);
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_4 {
            width: 40px;
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            height: 40px;
          }
          .vant_text_4 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
        .vant_flex_6 {
          padding: 16px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex-direction: column;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          display: flex;
          width: calc(50% - 8px);
          box-sizing: border-box;
          justify-content: flex-start;
          .vant_image_5 {
            width: 40px;
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            height: 40px;
          }
          .vant_text_5 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
      }
    }
    .vant_normal_3 {
      padding: 16px;
      background-color: #ffffff;
      margin: 12px 12px 12px 12px;
      box-sizing: border-box;
      .vant_text_6 {
        margin: 0px 0px 16px 0px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 18px;
        margin-bottom: 16px;
        font-weight: bold;
      }
      .vant_list_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        .vant_normal_4 {
          border: 1px solid #ebedf0;
          padding: 16px;
          background-color: #ffffff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_7 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_7 {
              font-size: 14px;
              box-sizing: border-box;
              color: #323233;
              font-weight: bold;
              display: flex;
            }
            .vant_tag_1 {
              font-size: 12px;
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_flex_8 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_text_8 {
              margin-right: 16px;
              margin: 0px 16px 0px 0px;
              color: #969799;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
            }
          }
          .vant_flex_9 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_text_9 {
              font-size: 14px;
              box-sizing: border-box;
              color: #969799;
              display: flex;
            }
          }
          .vant_flex_10 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-end;
            display: flex;
            .vant_button_1 {
              margin: 0px 0px 0px 8px;
              box-sizing: border-box;
              position: relative;
              margin-left: 8px;
            }
          }
        }
        .vant_normal_5 {
          border: 1px solid #ebedf0;
          padding: 16px;
          background-color: #ffffff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_11 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_10 {
              font-size: 14px;
              box-sizing: border-box;
              color: #323233;
              font-weight: bold;
              display: flex;
            }
            .vant_tag_2 {
              font-size: 12px;
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_flex_12 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_text_11 {
              margin-right: 16px;
              margin: 0px 16px 0px 0px;
              color: #969799;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
            }
          }
          .vant_flex_13 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_text_12 {
              font-size: 14px;
              box-sizing: border-box;
              color: #969799;
              display: flex;
            }
          }
          .vant_flex_14 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-end;
            display: flex;
            .vant_button_2 {
              margin: 0px 0px 0px 8px;
              box-sizing: border-box;
              position: relative;
              margin-left: 8px;
            }
          }
        }
        .vant_normal_6 {
          border: 1px solid #ebedf0;
          padding: 16px;
          background-color: #ffffff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_15 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_13 {
              font-size: 14px;
              box-sizing: border-box;
              color: #323233;
              font-weight: bold;
              display: flex;
            }
            .vant_tag_3 {
              font-size: 12px;
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_flex_16 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_text_14 {
              margin-right: 16px;
              margin: 0px 16px 0px 0px;
              color: #969799;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
            }
          }
          .vant_flex_17 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_text_15 {
              font-size: 14px;
              box-sizing: border-box;
              color: #969799;
              display: flex;
            }
          }
          .vant_flex_18 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-end;
            display: flex;
            .vant_button_3 {
              margin: 0px 0px 0px 8px;
              box-sizing: border-box;
              position: relative;
              margin-left: 8px;
            }
          }
        }
        .vant_normal_7 {
          border: 1px solid #ebedf0;
          padding: 16px;
          background-color: #ffffff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_19 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_16 {
              font-size: 14px;
              box-sizing: border-box;
              color: #323233;
              font-weight: bold;
              display: flex;
            }
            .vant_tag_4 {
              font-size: 12px;
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_flex_20 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_text_17 {
              margin-right: 16px;
              margin: 0px 16px 0px 0px;
              color: #969799;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
            }
          }
          .vant_flex_21 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_text_18 {
              font-size: 14px;
              box-sizing: border-box;
              color: #969799;
              display: flex;
            }
          }
          .vant_flex_22 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-end;
            display: flex;
            .vant_button_4 {
              margin: 0px 0px 0px 8px;
              box-sizing: border-box;
              position: relative;
              margin-left: 8px;
            }
          }
        }
        .vant_normal_8 {
          border: 1px solid #ebedf0;
          padding: 16px;
          background-color: #ffffff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_23 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_19 {
              font-size: 14px;
              box-sizing: border-box;
              color: #323233;
              font-weight: bold;
              display: flex;
            }
            .vant_tag_5 {
              font-size: 12px;
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_flex_24 {
            margin: 0px 0px 8px 0px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_text_20 {
              margin-right: 16px;
              margin: 0px 16px 0px 0px;
              color: #969799;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
            }
          }
          .vant_flex_25 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_text_21 {
              font-size: 14px;
              box-sizing: border-box;
              color: #969799;
              display: flex;
            }
          }
          .vant_flex_26 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-end;
            display: flex;
            .vant_button_5 {
              margin: 0px 0px 0px 8px;
              box-sizing: border-box;
              position: relative;
              margin-left: 8px;
            }
          }
        }
      }
    }
    .vant_normal_9 {
      box-sizing: border-box;
      right: 16px;
      position: fixed;
      bottom: 60px;
      z-index: 1000;
      .vant_button_6 {
        width: 56px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        box-sizing: border-box;
        position: relative;
        height: 56px;
      }
    }
  }
}
</style>
