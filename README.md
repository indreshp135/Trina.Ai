<div align="center">

<a href="https://carnation.southindia.cloudapp.azure.com/" target="_blank" title="Go to the Trina.ai website"><img width="196px" alt="trina.ai logo" src="./code/client/src/components/Header/logo.png"></a>


[![Trina.ai](https://img.shields.io/badge/Trina.ai-Visit%20Website-blue?style=for-the-badge&logo=appveyor)](https://carnation.southindia.cloudapp.azure.com/)

Trina revolutionizes hiring with advanced AI features, including intelligent interviewing and resume analysis. It's the future of recruitment, making hiring smarter and more efficient. Join us and experience the difference with Trina.

https://github.com/Hackathon2024-March/carnation/assets/63254562/e24844a1-3085-4090-b0d2-f18ce06e83e0

[Click here to check the demo video in youtube with full clarity](https://www.youtube.com/watch?v=iVQQzjhngdY)

</div>

## ✨ Features
1. **Resume Analysis**: Trina uses AI to analyze resumes and provide insights on the candidate's skills, experience, and more.

2. **Initial Screening**: Trina conducts an initial screening of candidates, saving time and effort for recruiters.

3. **Interview Analysis**: Trina uses AI to analyze interviews and provide insights on the candidate's performance.

4. **Job Matching**: Trina matches candidates with job openings, making it easier to find the right fit.

## 🏗️ Architecture

[High Level Design Architecture](./artifacts/design/README.md)

## 🚀 Getting Started
1. **Clone the repository**:
   ```sh
   git clone https://github.com/Hackathon2024-March/carnation
    ```

2. **Install the dependencies for the client**:
    ```sh
    cd carnation/code/client
    yarn install
    ```

3. **Install the dependencies for the server**:
    ```sh
    cd carnation/code/server
    sudo apt-get install ffmpeg tessaract-ocr
    pip install -r requirements.txt
    ```

4. **Start the client as development server**:
    ```sh
    cd carnation/code/client
    yarn dev
    ```

5. **Start the redis and database server**:
    ```sh
    cp carnation/code/server/.env.example carnation/code/server/.env
    sudo service redis-server start
    sudo service postgresql start
    ```

> [!NOTE]
> You need to have `redis`, and `postgresql` installed on your system. You can install the docker image of `redis` and `postgresql` using the following commands:
> ```sh
> docker compose up -d

6. **Copy lipsync models to the server**:
    Download the model from [this link](https://drive.google.com/file/d/1koFfBHRCI-i20Cd7IEVR6v6vvRg-ACY5/view?usp=sharing) and place it in the `carnation/code/server/trylipsync` folder.

    Download the video from [this link](https://drive.google.com/file/d/1bKqRy78HN63nXS318OMOAnmNM-d1D46j/view?usp=sharing) and place it in the `carnation/code/server/trylipsync/cache` folder.

7. **Run migrations and start the server**:
    ```sh
    cd carnation/code/server
    python manage.py migrate
    python manage.py runserver
    ```

8. **Start the celery worker**:
    ```sh
    cd carnation/code/server
    celery -A server worker -l info
    ```

Now you are good to go...

## 📊 Presentation
[Trina.ai Presentation](artifacts/demo_presentation/TRINA-AI-Based-Smart-Hire-Assistant.pptx)

## 🧪 Testing
[Trina.ai API test results](/artifacts/test_results/README.md)

## 📝 Conclusion

Trina is the future of hiring, making the process smarter and more efficient. With advanced AI features, including intelligent interviewing and resume analysis, Trina revolutionizes recruitment. Join us and experience the difference with Trina. Thank you for using Trina.
