# BITLY API AUTOMATION TESTS

## Set Up
1. Make sure Node.js is installed
2. Clone bitly repo:
```
$ git clone https://github.com/avostretsov/bitly-api-postman-tests.git
```
3. From bitly directory install dev dependencies:
```
$ npm install
```

### To run newman tests
```
$ npm test
```
### Reporting
1. Upon newman test completion html report gets generated.
2. Report can be found in the /newman folder
3. To view the report, copy its path and paste it into the browser > Enter

### To review Postman collection and the test code it is recommended to use Postman app to do so:
1. Have Postman app installed locally
```
https://www.postman.com/downloads/
```
2. From postman app > Import > Drag and Drop postman collection located under postman/Bitly.postman_collection.json