import pytesseract
from pdf2image import convert_from_bytes

class ResumeOcr:
    def text_from_pdf(self, uploaded_file):

        images = convert_from_bytes(uploaded_file)

        extracted_text = ""

        for image in images:
            text = pytesseract.image_to_string(image)
            extracted_text += text

        return extracted_text

