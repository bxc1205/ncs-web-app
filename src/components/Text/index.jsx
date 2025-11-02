import "./style.scss";

const FONT_FAMILIES = {
  regular: "Manrope",
  medium: "Manrope-Medium",
  "semi-bold": "Manrope-SemiBold",
  bold: "Manrope-Bold",
  "extra-bold": "Manrope-ExtraBold",
  light: "Manrope-Light",
  "extra-light": "Manrope-Light",
};

const Text = ({element = 'div', children, font = 'regular', color, lineHeight, style, className, ...props} ) => {
  const Element = element;
  return (
    <Element
      className={`Text ${className || ""}`}
      {...props}
      style={{
        fontFamily: FONT_FAMILIES[font],
        ...(color && { color }),
        ...(lineHeight && { lineHeight }),
        ...style,
      }}
    >
      {children}
    </Element>
  );
}

export default Text;