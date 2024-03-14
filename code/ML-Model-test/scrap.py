
# download_all_files("hackathontestdata2024", "downloaded_files")

# # save everything to file
# pdf_texts = extract_text_from_pdfs("downloaded_files")
# # for pdf_id, pdf_text in pdf_texts.items():
# #     with open(f"{'extracted_texts'}/{pdf_id}.txt", "w") as f:
# #         f.write(pdf_text)
# #         print(f"Saved {pdf_id}.txt")
# context = "Java J2EE developer 5 years experience"
# threshold = 0.1
# noOfMatches = 3

# # chat_api = ChatAPI(os.getenv("OPEN_AI_KEY"))
# # all_analysis = []
# # for pdf_id, pdf_text in pdf_texts.items():
# #     analysis_json = chat_api.evaluate_resume(pdf_text, context)
# #     # convert string to dictionary
# #     analysis_json = json.loads(analysis_json)
# #     analysis_json["id"] = pdf_id
# #     with open(f"analysis/evalutation_{pdf_id}.json", "w") as f:
# #         f.write(json.dumps(analysis_json))
# #         print(f"Saved {pdf_id}.json")
# #     all_analysis.append(analysis_json)

# # get all analysis from files
# all_analysis = []
# for file in os.listdir("analysis"):
#     with open(f"analysis/{file}", "r") as f:
#         analysis_json = f.read()
#         analysis_json = json.loads(analysis_json)
#         all_analysis.append(analysis_json)

# # print(all_analysis[0])

# response = generate_resume_ratings_response(all_analysis, threshold, noOfMatches)

# with open("response.json", "w") as f:
#     # convert dictionary to string
#     response = json.dumps(response)
#     f.write(response)
#     print("Saved response.json")
# print(response)

from chat_api import ChatAPI
import dotenv
import asyncio
import os

dotenv.load_dotenv()
async def main():
    chat_api = ChatAPI(os.getenv("OPEN_AI_KEY"), os.getenv("OPEN_AI_ENDPOINT"))
    print(await chat_api.evaluate_interview_answers("What is your greatest strength?"))

if __name__ == "__main__":
    asyncio.run(main())
