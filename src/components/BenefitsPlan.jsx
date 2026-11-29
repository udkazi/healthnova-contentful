
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';

const BenefitsPlan = ({ data }) => {
  if (!data) return null;

  return (
    <section className="benefits-plan">

      <h2>{data.mainTitle}</h2>

      {data.image?.url && (
        <img
          src={data.image.url}
          alt={data.mainTitle}
        />
      )}

      <div className="benefits-content">
        {data.pointLists?.json &&
          documentToReactComponents(data.pointLists.json)}
      </div>

    </section>
  );
};

export default BenefitsPlan;
