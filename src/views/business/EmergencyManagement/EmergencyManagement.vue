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
        title="应急管理"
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
        <vant-button-component
          id="vant_button_1"
          class="vant_button_1"
          ref="vant_button_1"
          type="danger"
          buttonText="一键报警"
          icon="phone-o"
        />
        <vant-cell-component
          id="vant_cell_1"
          class="vant_cell_1"
          cellText="应急通讯录"
          icon="https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-07-15/8307991570808866.png"
          imgHeight="24"
          imgWidth="24"
          iconMarginRight="12"
        />
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_3"
        ref="vant_normal_3"
        class="vant_normal_3"
      >
        <vant-flex-component
          id="vant_flex_1"
          ref="vant_flex_1"
          class="vant_flex_1"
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
              src="8307991545643042.png"
            />
            <vant-text-component
              id="vant_text_1"
              class="vant_text_1"
              ref="vant_text_1"
              text="应急预案"
              rowAlign="center"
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
              src="8307990874554402.png"
            />
            <vant-text-component
              id="vant_text_2"
              class="vant_text_2"
              ref="vant_text_2"
              text="应急演练"
              rowAlign="center"
            />
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_6"
            ref="vant_normal_6"
            class="vant_normal_6"
          >
            <vant-image-component
              id="vant_image_3"
              class="vant_image_3"
              ref="vant_image_3"
              src="8307991570808866.png"
            />
            <vant-text-component
              id="vant_text_3"
              class="vant_text_3"
              ref="vant_text_3"
              text="资源调度"
              rowAlign="center"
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
              src="8307991545643042.png"
            />
            <vant-text-component
              id="vant_text_4"
              class="vant_text_4"
              ref="vant_text_4"
              text="处置记录"
              rowAlign="center"
            />
          </vant-normal-component>
        </vant-flex-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_8"
        ref="vant_normal_8"
        class="vant_normal_8"
      >
        <vant-text-component
          id="vant_text_5"
          class="vant_text_5"
          ref="vant_text_5"
          text="处置记录"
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
                  id="vant_normal_9"
                  ref="vant_normal_9"
                  class="vant_normal_9"
                >
                  <vant-flex-component
                    id="vant_flex_2"
                    ref="vant_flex_2"
                    class="vant_flex_2"
                  >
                    <vant-text-component
                      id="vant_text_6"
                      class="vant_text_6"
                      ref="vant_text_6"
                      text="火灾应急事件"
                    />
                    <vant-tag-component
                      id="vant_tag_1"
                      class="vant_tag_1"
                      ref="vant_tag_1"
                      type="danger"
                      tagName="已处理"
                    />
                  </vant-flex-component>
                  <vant-text-component
                    id="vant_text_7"
                    class="vant_text_7"
                    ref="vant_text_7"
                    text="发生时间：2024-01-15 14:30"
                  />
                  <vant-text-component
                    id="vant_text_8"
                    class="vant_text_8"
                    ref="vant_text_8"
                    text="处置人员：张三、李四"
                  />
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_10"
                  ref="vant_normal_10"
                  class="vant_normal_10"
                >
                  <vant-flex-component
                    id="vant_flex_3"
                    ref="vant_flex_3"
                    class="vant_flex_3"
                  >
                    <vant-text-component
                      id="vant_text_9"
                      class="vant_text_9"
                      ref="vant_text_9"
                      text="化学品泄漏"
                    />
                    <vant-tag-component
                      id="vant_tag_2"
                      class="vant_tag_2"
                      ref="vant_tag_2"
                      type="warning"
                      tagName="处理中"
                    />
                  </vant-flex-component>
                  <vant-text-component
                    id="vant_text_10"
                    class="vant_text_10"
                    ref="vant_text_10"
                    text="发生时间：2024-01-14 09:15"
                  />
                  <vant-text-component
                    id="vant_text_11"
                    class="vant_text_11"
                    ref="vant_text_11"
                    text="处置人员：王五、赵六"
                  />
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_11"
                  ref="vant_normal_11"
                  class="vant_normal_11"
                >
                  <vant-flex-component
                    id="vant_flex_4"
                    ref="vant_flex_4"
                    class="vant_flex_4"
                  >
                    <vant-text-component
                      id="vant_text_12"
                      class="vant_text_12"
                      ref="vant_text_12"
                      text="设备故障"
                    />
                    <vant-tag-component
                      id="vant_tag_3"
                      class="vant_tag_3"
                      ref="vant_tag_3"
                      type="success"
                      tagName="已完成"
                    />
                  </vant-flex-component>
                  <vant-text-component
                    id="vant_text_13"
                    class="vant_text_13"
                    ref="vant_text_13"
                    text="发生时间：2024-01-13 16:45"
                  />
                  <vant-text-component
                    id="vant_text_14"
                    class="vant_text_14"
                    ref="vant_text_14"
                    text="处置人员：孙七、周八"
                  />
                </vant-normal-component>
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
                    <vant-text-component
                      id="vant_text_15"
                      class="vant_text_15"
                      ref="vant_text_15"
                      text="人员受伤"
                    />
                    <vant-tag-component
                      id="vant_tag_4"
                      class="vant_tag_4"
                      ref="vant_tag_4"
                      type="danger"
                      tagName="已处理"
                    />
                  </vant-flex-component>
                  <vant-text-component
                    id="vant_text_16"
                    class="vant_text_16"
                    ref="vant_text_16"
                    text="发生时间：2024-01-12 11:20"
                  />
                  <vant-text-component
                    id="vant_text_17"
                    class="vant_text_17"
                    ref="vant_text_17"
                    text="处置人员：吴九、郑十"
                  />
                </vant-normal-component>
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
                      id="vant_text_18"
                      class="vant_text_18"
                      ref="vant_text_18"
                      text="自然灾害"
                    />
                    <vant-tag-component
                      id="vant_tag_5"
                      class="vant_tag_5"
                      ref="vant_tag_5"
                      tagName="待处理"
                    />
                  </vant-flex-component>
                  <vant-text-component
                    id="vant_text_19"
                    class="vant_text_19"
                    ref="vant_text_19"
                    text="发生时间：2024-01-11 08:00"
                  />
                  <vant-text-component
                    id="vant_text_20"
                    class="vant_text_20"
                    ref="vant_text_20"
                    text="处置人员：待分配"
                  />
                </vant-normal-component>
              </van-cell>
            </van-list>
          </van-pull-refresh>
        </div>
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./EmergencyManagement";
import mixinConfig from "./EmergencyManagementConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "EmergencyManagement",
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
      .vant_button_1 {
        margin: 0px 0px 12px 0px;
        box-sizing: border-box;
        margin-bottom: 12px;
        position: relative;
      }
      .vant_cell_1 {
        box-sizing: border-box;
      }
    }
    .vant_normal_3 {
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
        .vant_normal_4 {
          padding: 12px;
          border-radius: 8px;
          text-align: center;
          flex: 0 0 calc(50% - 8px);
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          box-sizing: border-box;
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
        .vant_normal_5 {
          padding: 12px;
          border-radius: 8px;
          text-align: center;
          flex: 0 0 calc(50% - 8px);
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          box-sizing: border-box;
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
        .vant_normal_6 {
          padding: 12px;
          border-radius: 8px;
          text-align: center;
          flex: 0 0 calc(50% - 8px);
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          box-sizing: border-box;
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
        .vant_normal_7 {
          padding: 12px;
          border-radius: 8px;
          text-align: center;
          flex: 0 0 calc(50% - 8px);
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          box-sizing: border-box;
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
      }
    }
    .vant_normal_8 {
      background-color: #ffffff;
      margin: 12px 12px 12px 12px;
      box-sizing: border-box;
      .vant_text_5 {
        padding: 16px;
        color: #333333;
        display: flex;
        box-sizing: border-box;
        font-size: 16px;
        font-weight: bold;
      }
      .vant_list_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        .vant_normal_9 {
          padding: 12px 16px;
          box-sizing: border-box;
          border-bottom: 1px solid #f0f0f0;
          .vant_flex_2 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              font-weight: bold;
              display: flex;
            }
            .vant_tag_1 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_text_7 {
            margin: 0px 0px 4px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 4px;
          }
          .vant_text_8 {
            font-size: 14px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
        }
        .vant_normal_10 {
          padding: 12px 16px;
          box-sizing: border-box;
          border-bottom: 1px solid #f0f0f0;
          .vant_flex_3 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_9 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              font-weight: bold;
              display: flex;
            }
            .vant_tag_2 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_text_10 {
            margin: 0px 0px 4px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 4px;
          }
          .vant_text_11 {
            font-size: 14px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
        }
        .vant_normal_11 {
          padding: 12px 16px;
          box-sizing: border-box;
          border-bottom: 1px solid #f0f0f0;
          .vant_flex_4 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_12 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              font-weight: bold;
              display: flex;
            }
            .vant_tag_3 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_text_13 {
            margin: 0px 0px 4px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 4px;
          }
          .vant_text_14 {
            font-size: 14px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
        }
        .vant_normal_12 {
          padding: 12px 16px;
          box-sizing: border-box;
          border-bottom: 1px solid #f0f0f0;
          .vant_flex_5 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_15 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              font-weight: bold;
              display: flex;
            }
            .vant_tag_4 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_text_16 {
            margin: 0px 0px 4px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 4px;
          }
          .vant_text_17 {
            font-size: 14px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
        }
        .vant_normal_13 {
          padding: 12px 16px;
          box-sizing: border-box;
          border-bottom: 1px solid #f0f0f0;
          .vant_flex_6 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_18 {
              font-size: 14px;
              box-sizing: border-box;
              color: #333333;
              font-weight: bold;
              display: flex;
            }
            .vant_tag_5 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_text_19 {
            margin: 0px 0px 4px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 4px;
          }
          .vant_text_20 {
            font-size: 14px;
            box-sizing: border-box;
            color: #666;
            display: flex;
          }
        }
      }
    }
  }
}
</style>
