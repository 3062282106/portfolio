import { SCENE_ROLES, SCENE_USE_CASES } from "../content.js";
import "./scene-future.css";

const LOOP_STEPS = [
  { label: "真实需求", type: "need" },
  { label: "建设能力", type: "build" },
  { label: "用起来", type: "use" },
  { label: "收集反馈", type: "feedback" },
  { label: "打磨迭代", type: "iterate" },
  { label: "投入使用", type: "release" },
];

/**
 * 需求与反馈闭环及平台使用场景
 */
export default function SceneFuture() {
  return (
    <section className="scene" id="scene" aria-labelledby="scene-title">
      <div className="container">
        <h2 className="scene-title reveal" id="scene-title">需求驱动建设，反馈反哺迭代</h2>
        <div className="scene-overview reveal">
          <div className="scene-intro">
            <p>市场产品已经很会「生成」，内部生产真正要求「能交付」。平台定位是把规则与标准封装成网页服务：聚合已验证工作流，降低部署、学习与重复沟通成本。不重复造模型，只把高频、可标准化、可验收的生产环节做成业务服务。</p>
          </div>
          <ol className="loop-grid" aria-label="需求、建设、使用、反馈、迭代与投入使用，反馈回到真实需求形成闭环">
            {LOOP_STEPS.map((step, index) => (
              <li className={`loop-node loop-${step.type}`} key={step.type}><span>0{index + 1}</span><b>{step.label}</b></li>
            ))}
            <li className="loop-return" aria-hidden="true" />
          </ol>
        </div>

        <div className="scene-groups reveal">
          <section aria-labelledby="scene-audiences-title">
            <h3 id="scene-audiences-title">同一平台，承接两类生产需求</h3>
            <div className="scene-cards">
              {SCENE_ROLES.map(({ title, text }) => (
                <article className="scene-card" key={title}>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>
          <section aria-labelledby="scene-use-cases-title">
            <h3 id="scene-use-cases-title">把高频业务场景直接做成功能入口</h3>
            <ol className="scene-cards scene-use-cases" role="list">
              {SCENE_USE_CASES.map(({ title, text }, index) => (
                <li className="scene-card" key={title}>
                  <span aria-hidden="true">0{index + 1}</span>
                  <div><h4>{title}</h4><p>{text}</p></div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </section>
  );
}
