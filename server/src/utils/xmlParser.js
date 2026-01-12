const xml2js = require('xml2js');

const parseXMLToJSON = async (xmlData) => {
  const parser = new xml2js.Parser({
    explicitArray: false,
    ignoreAttrs: false,
    mergeAttrs: true,
    strict: false,
    normalizeTags: true,
    attrNameProcessors: [(name) => name.toLowerCase()],
  });

  try {
    const result = await parser.parseStringPromise(xmlData);
    return result;
  } catch (error) {
    throw new Error(`XML Parsing Error: ${error.message}`);
  }
};

module.exports = { parseXMLToJSON };
