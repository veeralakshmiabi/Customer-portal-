const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const request = require("request");
const X2JS = require("x2js");

const app = express();
const PORT = 8000;

app.use(cors());
app.use(bodyParser.json());

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

// Customer Login Route
app.post("/custlogin", (req, res) => {
    const { username, password } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_CUST_LOGIN_SV>
         <IV_CUSTOMER_ID>${username}</IV_CUSTOMER_ID>
         <IV_CUSTOMER_PASS>${password}</IV_CUSTOMER_PASS>
      </urn:ZFM_CUST_LOGIN_SV>
   </soapenv:Body>
</soapenv:Envelope> 
    `;
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_login_cust_sv2?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});


// Customer profile route
app.post("/custprofile", (req, res) => {
    const { username } = req.body;

    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_CUST_PROFILE_SV>
         <IV_KUNNR>${username}</IV_KUNNR>
      </urn:ZFM_CUST_PROFILE_SV>
   </soapenv:Body>
</soapenv:Envelope>

         `;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_profile_cust_sv?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});

//Customer inquiry
app.post("/custinquiry", (req, res) => {
    const { username } = req.body;

    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_CUST_INQUIRY_SV>
         <IV_KUNNR>${username}</IV_KUNNR>
      </urn:ZFM_CUST_INQUIRY_SV>
   </soapenv:Body>
</soapenv:Envelope>
`;


    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_inquiry_cust_sv2?sap-client=100',
        headers: {
            'Content-Type': 'text/xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});


//Customer Sales order data
app.post("/custsalesorder", (req, res) => {
    const { username } = req.body;

   const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_CUST_SALESORDER_SV>
         <IV_KUNNR>${username}</IV_KUNNR>
      </urn:ZFM_CUST_SALESORDER_SV>
   </soapenv:Body>
</soapenv:Envelope>
`;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_salesorder_cust_sv2?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});

//Customer list of delivery
app.post("/custdelivery", (req, res) => {
    const { username } = req.body;

   const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_CUST_DELIVERY_SV>
         <IV_KUNNR>${username}</IV_KUNNR>
      </urn:ZFM_CUST_DELIVERY_SV>
   </soapenv:Body>
</soapenv:Envelope>
`;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_delivery_cust_sv2?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});


//Customer invoice

app.post("/custinvoice", (req, res) => {
    const { username } = req.body;

  const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_CUST_INVOICE_DISP_SV>
         <IV_KUNNR>${username}</IV_KUNNR>
      </urn:ZFM_CUST_INVOICE_DISP_SV>
   </soapenv:Body>
</soapenv:Envelope>
`;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_invoice_disp_cust_sv?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});
//INVOICE FORM
//Customer invoice

// index.js
app.post("/custinvoiceform", (req, res) => {
    // Correctly extract both username AND invoiceNo
    const { username, invoiceNo } = req.body; // <--- THIS IS THE CRITICAL FIX

    // Add console.logs for debugging:
    console.log(`[custinvoiceform] Received request for PDF: Username - ${username}, InvoiceNo - ${invoiceNo}`);

    const soapBody = `
        <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                          xmlns:urn="urn:sap-com:document:sap:rfc:functions">
           <soapenv:Header/>
           <soapenv:Body>
              <urn:ZFM_CUST_INVOICE_SV>
                 <IV_VBELN>${invoiceNo}</IV_VBELN> </urn:ZFM_CUST_INVOICE_SV>
           </soapenv:Body>
        </soapenv:Envelope>
    `;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_invoice_cust_form_sv?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("[custinvoiceform] Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        console.log("[custinvoiceform] Raw SAP SOAP Response Body:", body); // Log for inspection

        try {
            const x2js = new X2JS();
            const jsonResponse = x2js.xml2js(body);
            console.log("[custinvoiceform] Parsed JSON Response:", JSON.stringify(jsonResponse, null, 2)); // Log for inspection
            res.send(jsonResponse);
        } catch (parseError) {
            console.error("[custinvoiceform] XML parsing error:", parseError);
            console.error("[custinvoiceform] Original body that failed parsing:", body);
            res.status(500).send({ error: "Failed to parse SOAP response." });
        }
    });
});

//PAYMENT AND AGING
app.post("/custpayage", (req, res) => {
    const { username } = req.body;

  const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_CUST_PAYAGE_SV>
         <I_KUNNR>${username}</I_KUNNR>
      </urn:ZFM_CUST_PAYAGE_SV>
   </soapenv:Body>
</soapenv:Envelope> 
`;

    const options = {
        method: 'POST',
        url: '	http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_cust_payage_sv2?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});



// CREDIT&DEBIT MEMO

app.post("/custcd", (req, res) => {
    const { username } = req.body;

   const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_CUST_CREDITDEBIT_SV>
        <IV_KUNNR>${username}</IV_KUNNR>
      </urn:ZFM_CUST_CREDITDEBIT_SV>
   </soapenv:Body>
</soapenv:Envelope>
`;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_creditdebit_cust_sv2?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});

//CUSTOMER OVERALL SALES DATA

app.post("/custoverallsales", (req, res) => {
    const {username} = req.body;

   const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_CUST_OVERALLSALES_SV>
         <IV_KUNNR>${username}</IV_KUNNR>
      </urn:ZFM_CUST_OVERALLSALES_SV>
   </soapenv:Body>
</soapenv:Envelope>
`;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_overaallsales_cust_sv2?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});

app.listen(PORT, () => {
    console.log(`Customer Login Server running on http://localhost:${PORT}`);
});
