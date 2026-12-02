import { faqList } from "../../data/accordion";
import { ChevronDownGlassOutlineIcon } from "@thesvg/ui-react";
import "./accordion.scss";

function Accordion() {
  return (
    <div className="accordion">
      {faqList.map((faq) => (
        <details className="accordion__item" key={faq.id} name="faq">
          <summary>
            {faq.title}
            <ChevronDownGlassOutlineIcon aria-hidden="true" className="chevron" />
          </summary>
          <p>{faq.content}</p>
        </details>
      ))}
    </div>
  );
}

export default Accordion;