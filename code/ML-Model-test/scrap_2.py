import asyncio
import aiohttp
import time
from multiprocessing import Pool

# make a request to pradeep707.me 100 times parallely using asyncio and print all html together
async def fetch_html(url):
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            return await response.text()

async def batch_requests(urls):
    htmls = await asyncio.gather(*[fetch_html(url) for url in urls])
    return htmls

def worker(urls):
    return asyncio.run(batch_requests(urls))

def main():
    time1 = time.time()
    urls = ["https://pradeep707.me"] * 120
    with Pool(processes=2) as pool:
        results = pool.map(worker, [urls[:60], urls[60:]])
    htmls = [html for batch in results for html in batch]
    time2 = time.time()
    print(htmls)
    print(f"Time taken: {time2 - time1}")

if __name__ == "__main__":
    main()