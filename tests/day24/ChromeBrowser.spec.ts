import {LaunchBrowser} from './LaunchBrowser.spec';
class ChromeBrowser extends LaunchBrowser{

    launch(){
    super.launch();  
    console.log("Browser is launch");
}
}

 let chromeOptions = new ChromeBrowser();
    chromeOptions.launch();


    