import "./styles/WhatIDo.css";
import { config } from "../../config";
const WhatIDo = () => (
  <section className="whatIDO" aria-labelledby="what-heading">
    <div className="what-box">
      <h2 id="what-heading">
        WHAT
        <br />
        <span> I DO</span>
      </h2>
    </div>
    <div className="what-box">
      <div className="what-box-in">
        {[config.skills.develop, config.skills.design].map((skill) => (
          <article className="what-content" key={skill.title}>
            <div className="what-content-in">
              <h3>{skill.title}</h3>
              <h4>{skill.description}</h4>
              <p>{skill.details}</p>
              <h5>Skillset & tools</h5>
              <ul className="what-content-flex">
                {skill.tools.map((tool) => (
                  <li key={tool} className="what-tags">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
export default WhatIDo;
