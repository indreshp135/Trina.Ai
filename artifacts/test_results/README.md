## Testing

We conducted thorough testing of the application to ensure its functionality and performance. Here are the test results for four sample requests:

### 1. PING 

**Test Case:** Get the status of the application and its dependencies.

**Request:**

```bash
GET https://carnation.southindia.cloudapp.azure.com/api/ping
```

**Expected Behavior:** The application should respond with a status of "healthy" and the status of its dependencies.

**Test Result:** ✅ Passed

**Response:**

Code: 200 OK 
```json
{
    "status": "healthy",
    "dependencies": {
        "modelAPIS": {
            "AzureOpenAI": "online"
        },
        "database": {
            "connection": "available",
            "responseTime": "0.24 ms"
        },
        "memory": {
            "usage": "14.7%"
        },
        "cpu": {
            "usage": "2.6%"
        }
    }
}
```

### 2. Search API - Mandatory Case


**Test Case:** Search for the top 3 matching resumes for the given job description.

**Request:**

```bash 
POST https://carnation.southindia.cloudapp.azure.com/api/search
```
```json
{
  "context": "Java J2EE developer 5 years experience",
  "category": "resume",
  "threshold": 0.1,
  "noOfMatches": 3,
  "inputPath": "https://console.cloud.google.com/storage/browser/hackathontestdata2024"
}
```

**Expected Behavior:** The application should respond with the top 3 matching documents for the given context and category.

**Test Result:** ✅ Passed

**Response:**

Code: 200 OK 
```json
{
    "count": 3,
    "metadata": {
        "confidenceScore": 0.1
    },
    "results": [
        {
            "id": "10030015",
            "path": "10030015.pdf",
            "score": 0.1
        },
        {
            "id": "10041713",
            "path": "10041713.pdf",
            "score": 0.1
        },
        {
            "id": "3547447",
            "path": "3547447.pdf",
            "score": 0.1
        }
    ],
    "status": "success"
}
```

### 3. Search API - Good To Have Case

**Test Case:** Search for the top 5 matching job descriptons for the given resume.

**Request:**

```bash
POST https://carnation.southindia.cloudapp.azure.com/api/search
```
```json
{
  "context": "Java J2EE developer 5 years experience",
  "category": "job",
  "threshold": 0.1,
  "noOfMatches": 3,
  "inputPath": "https://console.cloud.google.com/storage/browser/hackathon1415/JD"
}
```

**Expected Behavior:** The application should respond with the top 3 matching documents for the given context and category.

**Test Result:** ✅ Passed

**Response:**

Code: 200 OK 
```json
{
    "count": 3,
    "metadata": {
        "confidenceScore": 0.67
    },
    "results": [
        {
            "id": "Senior Software Engineer-R-342629",
            "path": "Senior Software Engineer-R-342629.docx",
            "score": 0.7
        },
        {
            "id": "Senior Software Engineer-R-342667",
            "path": "Senior Software Engineer-R-342667.docx",
            "score": 0.65
        },
        {
            "id": "Senior Software Engineer-R-334622",
            "path": "Senior Software Engineer-R-334622.docx",
            "score": 0.65
        }
    ],
    "status": "success"
}
```

### 4. Search API - Negative Case

**Test Case:** Check the application's response when an unsupported category is provided.

**Request:**

```bash
POST https://carnation.southindia.cloudapp.azure.com/api/search
```
```json
{
  "context": "Java J2EE developer 5 years experience",
  "category": "inventory",
  "threshold": 0.1,
  "noOfMatches": 5,
  "inputPath": "https://console.cloud.google.com/storage/browser/hackathontestdata2024"
}
```

**Expected Behavior:** The application should respond with an error message indicating that the category is not supported.

**Test Result:** ✅ Passed

**Response:**

Code: 400 Bad Request
```json
{
    "status": "Bad Request Please check category should be either resume or job!"
}
```
