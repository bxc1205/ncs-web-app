export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^\d{10}$/;
  return phoneRegex.test(phone);
};

export const validateZipCode = (value) => {
  const isValid = /^\d{5}$/.test(value);
  return isValid;
};

export const findNodeByValue = (nodes, targetValue) => {
  for (const node of nodes) {
    if (node.value === targetValue) {
      return node;
    }
    if (node.children) {
      const foundNode = findNodeByValue(node.children, targetValue);
      if (foundNode) {
        return foundNode;
      }
    }
  }
  return null;
};

export const findNodeByName = (nodes, targetValue) => {
  for (const node of nodes) {
    if (
      node.name.toLowerCase() === targetValue.toLowerCase() ||
      node.name.toLowerCase().replace(/-/g, "") ===
        targetValue.toLowerCase().replace(/-/g, "")
    ) {
      return node;
    }
    if (node.children) {
      const foundNode = findNodeByName(node.children, targetValue);
      if (foundNode) {
        return foundNode;
      }
    }
  }
  return null;
};

export const findNodeByNameDTO = (nodes, targetValue) => {
  for (const node of nodes) {
    if (node.name.toLowerCase() === targetValue.toLowerCase()) {
      return node;
    }
    if (node.childrenDTO) {
      const foundNode = findNodeByNameDTO(node.childrenDTO, targetValue);
      if (foundNode) {
        return foundNode;
      }
    }
  }
  return null;
};

export const formatPhoneNumber = (value) => {
  const formattedValue = value?.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3");
  return formattedValue;
};

export function areObjectsEqual(obj1, obj2) {
  const keys1 = Object.keys(obj1).sort();
  const keys2 = Object.keys(obj2).sort();

  if (keys1.length !== keys2.length) {
    return false;
  }

  for (const key of keys1) {
    if (obj1[key] !== obj2[key]) {
      return false;
    }
  }

  return true;
}

export const convertInches = (dataToConvert, unit) => {
  if (!dataToConvert) return;
  let retvalue = "";
  let feet, inches, numerator, denominator, gcdenum;
  dataToConvert = dataToConvert.toString();
  let fraction = dataToConvert;

  denominator = 32;

  if (dataToConvert > 0) {
    if (unit === "IN X/XX") {
      inches = Math.floor(dataToConvert);
      fraction = dataToConvert - inches;
      numerator = Math.round(fraction * 32);
      retvalue = inches.toFixed(0);

      if (numerator > 0) {
        gcdenum = gcd(numerator, denominator);
        numerator = numerator / gcdenum;
        denominator = denominator / gcdenum;
        retvalue += " " + numerator + "/" + denominator;
      }
    } else if (unit === "FT-IN.XXXX") {
      feet = Math.floor(dataToConvert / 12);
      fraction = dataToConvert - feet * 12;
      retvalue = feet.toFixed(0) + "-" + fraction.toFixed(4);
    } else if (unit === "FT-IN X/XX") {
      feet = Math.floor(dataToConvert / 12);
      fraction = dataToConvert - feet * 12;
      inches = Math.floor(fraction);
      fraction = fraction - inches;
      numerator = Math.round(fraction * 32);
      retvalue = feet.toFixed(0) + "-" + inches.toFixed(0);

      if (numerator > 0) {
        gcdenum = gcd(numerator, denominator);
        numerator = numerator / gcdenum;
        denominator = denominator / gcdenum;
        retvalue += " " + numerator + "/" + denominator;
      }
    } else if (unit === "mm") {
      retvalue = (dataToConvert * 25.4).toFixed(0);
    } else {
      retvalue = dataToConvert;
    }
  }

  return retvalue;
};

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

export const convertToInches = (dataToConvert, unit) => {
  if (dataToConvert === null || dataToConvert === undefined) return null;

  switch (unit) {
    case "IN X/XX":
      return convertInchesToInches(dataToConvert);
    case "FT-IN.XXXX":
      return convertFeetInchesToInches(dataToConvert);
    case "FT-IN X/XX":
      return convertFeetInchesWithFractionToInches(dataToConvert);
    case "mm":
      return convertMillimetersToInches(dataToConvert);
    default:
      return dataToConvert;
  }
};

const convertInchesToInches = (inches) => {
  return inches;
};

const convertFeetInchesToInches = (feetInches) => {
  const [feet, inches] = feetInches.split("-");
  return (parseInt(feet) * 12 + parseFloat(inches)).toFixed(2);
};

const convertFeetInchesWithFractionToInches = (feetInchesWithFraction) => {
  const [feetInches, fraction] = `${feetInchesWithFraction}`.split(" ");
  if (fraction) {
    const [feet, inches] = feetInches.split("-");
    const [numerator, denominator] = fraction.split("/");
    return (
      parseInt(feet) * 12 +
      parseFloat(inches) +
      parseInt(numerator) / parseInt(denominator)
    ).toFixed(2);
  } else {
    return feetInchesWithFraction;
  }
};

const convertMillimetersToInches = (millimeters) => {
  return (millimeters * 0.0393701).toFixed(2);
};

export const convertAttributes = (attributeList) => {
  const updatedLineItems = { ...attributeList.lineItems };
  for (const key in updatedLineItems) {
    if (updatedLineItems.hasOwnProperty(key)) {
      if (["Width", "Height", "Diameter"].includes(key)) {
        const item = updatedLineItems[key];
        if (item.currentValue !== undefined) {
          const convertedValue = convertInches(item.currentValue, unit);
          item.currentValue = convertedValue;
        }
      }
    }
  }
  return updatedLineItems;
};

export const CalcFpmCfm = (code, entry, freeArea) => {
  // note: size passed is always in inches
  let retValue = 0;
  if (freeArea > 0) {
    if (code.toUpperCase() === "FPM") {
      retValue = Math.round(entry / freeArea);
    } else {
      // to CFM
      retValue = Math.round(entry * freeArea);
    }
  }
  return retValue;
};
