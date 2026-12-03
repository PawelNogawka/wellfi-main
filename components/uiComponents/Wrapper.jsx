
import "./Wrapper.scss";

const Wrapper = ({ children, margin }) => {
  return <div className={`${'wrapper'} ${margin ? "wrapper--margin" : ""}`}>{children}</div>;
};

export default Wrapper;