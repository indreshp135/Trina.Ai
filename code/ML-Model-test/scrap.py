import re

with open('output/interview_answers.json', 'r') as file:
    response = file.read()
    # use regex to get everything between { and } including new lines
    json_data = re.search(r"{.*}", response, re.DOTALL)
    if json_data:
        print(json_data.group())
    # else:
        # print(response)