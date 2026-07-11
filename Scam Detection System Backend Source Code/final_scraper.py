import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin

def scrape_product_page(url):
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        soup = BeautifulSoup(response.text, 'html.parser')

        # PRODUCT section fallback
        # === PRODUCT SECTION ===
        # === PRODUCT SECTION (covers all 8 sites) ===
        product_section = (
                soup.find(class_='product-section') or
                soup.find(class_='product-info') or
                soup.find(class_='card-body') or
                soup.find('p', class_='card-text') or
                soup.find('div', class_='description') or
                soup.find('div', class_='border') or
                soup.find('div', class_='border-danger') or
                soup.find('div', class_='border-success') or
                soup.find('div', class_='col-md-4')
        )

        # Fallback: if still not found, look for a <p> immediately after a heading
        if not product_section:
            h1 = soup.find('h1')
            if h1:
                next_p = h1.find_next_sibling('p')
                if next_p:
                    product_section = next_p

        # === REVIEWS SECTION (covers "Reviews", "User Comments", "Testimonials", etc.) ===
        reviews_section = (
                soup.find(class_='reviews') or
                soup.find(class_='user-feedback') or
                soup.find('div', class_='mt-4') or
                soup.find('div', class_='list-group') or
                soup.find('ul', class_='list-group') or
                soup.find('div', class_='testimonial')
        )

        # Fallback: Look for <h3>/<h4> tags containing review-like keywords, then get next sibling
        # Fallback: Look for <h3>/<h4> tags containing review-like keywords, then get next <ul> or <div> with list-group
        if not reviews_section:
            for h in soup.find_all(['h3', 'h4']):
                heading_text = h.get_text(strip=True).lower()
                if any(word in heading_text for word in ['review', 'comment', 'testimonial']):
                    # Find the next <ul> or <div class="list-group"> that follows
                    next_siblings = h.find_all_next()
                    for sib in next_siblings:
                        if sib.name == 'ul' or ('list-group' in sib.get('class', [])):
                            reviews_section = sib
                            break

        # === REFUND SECTION (handles all refund/return policies used) ===
        refund_section = (
                soup.find(class_='refund-policy') or
                soup.find(class_='return-policy') or
                soup.find(class_='alert') or
                soup.find('div', class_='alert-warning') or
                soup.find('div', class_='alert-info')
        )

        # Fallback: Match on text-based headings if above fail
        if not refund_section:
            for tag in soup.find_all(['div', 'p', 'section']):
                if tag and tag.get_text(strip=True).lower().startswith('refund'):
                    refund_section = tag
                    break

        return {
            "url": url,
            "product": product_section.get_text(strip=True) if product_section else "❌ Not Found",
            "reviews": reviews_section.get_text(strip=True) if reviews_section else "❌ Not Found",
            "refund": refund_section.get_text(strip=True) if refund_section else "❌ Not Found"
        }

    except Exception as e:
        return {"url": url, "error": f"⚠️ Failed to scrape: {e}"}


def handle_index_page(index_url):
    try:
        print(f"🔗 Crawling index page: {index_url}")
        response = requests.get(index_url)
        soup = BeautifulSoup(response.text, 'html.parser')

        links = soup.find_all("a", href=True)
        product_links = [
            urljoin(index_url, link['href'])
            for link in links
            if link['href'].endswith(".html") and "index" not in link['href'].lower()
        ]

        print(f"🧭 Found {len(product_links)} product links:\n")

        results = []
        for link in product_links:
            print(f"🔍 Scraping: {link}")
            result = scrape_product_page(link)
            results.append(result)

        return results

    except Exception as e:
        print(f"⚠️ Could not crawl index page: {e}")
        return []


# === CLI TESTING ===
if __name__ == "__main__":
    print("🕵️ Scam Site Scraper (Index + Product Page Mode)")
    input_url = input("Enter full page URL (index or product): ").strip()

    if "index" in input_url:
        pages = handle_index_page(input_url)
        for entry in pages:
            print(f"\n🌐 URL: {entry['url']}")
            print("🛒 PRODUCT:", entry.get("product", "❌"))
            print("📝 REVIEWS:", entry.get("reviews", "❌"))
            print("💳 REFUND:", entry.get("refund", "❌"))
    else:
        result = scrape_product_page(input_url)
        print(f"\n🌐 URL: {result['url']}")
        if "error" in result:
            print(result["error"])
        else:
            print("🛒 PRODUCT:", result["product"])
            print("📝 REVIEWS:", result["reviews"])
            print("💳 REFUND:", result["refund"])
