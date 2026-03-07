import { Component } from "@angular/core";

@Component({
    selector: 'app-server',
    templateUrl: './server.component.html',
    styleUrls: ['./server.component.css']
})
export class ServerComponent  {
    serverID: number = 10;
    serverStatus: string = 'offline';
    serverCreationStatus = false;
    imgURL = 'https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png';
    linkURL = 'https://www.google.com';
    serverCreation="No server was created!";
    serverName = 'Server 1';

get status(){
    return this.serverStatus;
}

onCreateServer(){
    this.serverCreation='Server was created successfully!';
}

}