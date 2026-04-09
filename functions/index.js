const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

exports.testFunction = functions.https.onCall((data, context) => {
  return {
    message: "Bangbom backend ready",
  };
});
