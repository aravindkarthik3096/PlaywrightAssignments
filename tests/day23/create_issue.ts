import axios from "axios";

async function createIssue(){
    const response = await axios.post("https://aravindkarthik3010.atlassian.net/rest/api/2/issue",
        {
    "fields": {
        "project": {
            "key": "APP"
        },
        "issuetype": {
            "name": "Bug"
        },
        "summary": "Login page issue created by playwright API",
        "description": "Detailed description regarding the issue by playwright API"
    }
},
{
    headers: {
        "Content-Type"  : "application/json",
    },
    auth: {
        username: "aravindkarthik3010@gmail.com",
        password: "ATATT3xFfGF0DrVc0ORj7YHyj6O2xwYBbUA0sE8GIUK4oo0Wy_p-tDR86P9VZQebmv_tls4uX6-onPP6fC3bG8tPz2l1XnnbxFVrjFTw_eZm2QHN0PLKImd9FZ1vhdlS8IR7EBdmrhYEB4mTKgwITCk8guUx6rXnz6JZasBJNDMmmDnrDF_F5Qc=2AD75D08"
    }
});

console.log("Response Status Code: ", response.status);
// console.log("Response Body: ", response.data);

}

createIssue();