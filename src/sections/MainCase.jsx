import LoopVideo from "../components/LoopVideo.jsx";
import Placeholder from "../components/Placeholder.jsx";
import { CASE_RESULT } from "../content.js";

export default function MainCase() {
  return (
    <section className="main-case section-pad" id="main-case" aria-labelledby="marketing-case-title">
      <div className="container">
        <h2 className="case-heading reveal" id="marketing-case-title">
          <span>CASE 01</span> 营销素材 AI 生产管线
        </h2>

        <div className="marketing-overview">
          <div className="marketing-copy reveal">
            <h3>一次提交，交付多规格成品</h3>
            <p className="marketing-example">以《梦幻西游》手游回流活动为例</p>
            <p>同一活动要适配多个渠道资源位。运营需要逐一核对尺寸、文件体积和安全区，生成的素材也需要按品牌规范审核和修正。</p>
            <p>将活动、渠道和素材收敛为业务输入，自动匹配 64 个宣发渠道的规格和场景策略。生成时分别用版式和主体参考约束布局与角色，再按安全区合成。系统校验成品并修正失败项，一次提交即可交付多规格 A/B 双版素材。</p>

            <dl className="marketing-metrics">
              {CASE_RESULT.map(({ value, label }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="marketing-demo reveal">
            <LoopVideo
              src="/projects/flowx/marketing-multi-size-ab-skill.mp4"
              alt="营销素材批量生成演示，包含参考图上传、多规格配置和 A/B 双版生成"
              width="1040"
              height="585"
            />
          </figure>
        </div>

        <div className="delivery-gallery reveal">
          <figure className="delivery-wide"><img src="/projects/flowx/marketing-wide.webp" alt="梦幻西游回流活动插屏广告成品" width="1110" height="477" loading="lazy" decoding="async" /></figure>
          <figure className="delivery-portrait"><img src="/projects/flowx/marketing-popup.png" alt="梦幻西游回流活动大神启动弹窗成品" width="580" height="870" loading="lazy" decoding="async" /></figure>
          <figure className="delivery-landscape"><img src="/projects/flowx/marketing-feed.png" alt="同批回流活动内容流横幅成品" width="690" height="188" loading="lazy" decoding="async" /></figure>
        </div>

        <details className="evidence-details reveal">
          <summary>查看营销模块界面与生成预览 <span aria-hidden="true">＋</span></summary>
          <div className="case-shots">
            <Placeholder title="游戏回流营销素材模块的业务配置界面" src="/projects/游戏回流.webp" />
            <Placeholder title="游戏回流营销素材模块的生成结果预览" src="/projects/游戏回流2.webp" />
          </div>
        </details>
      </div>
    </section>
  );
}
