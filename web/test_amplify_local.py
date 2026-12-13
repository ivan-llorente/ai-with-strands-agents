"""Requires Amplify on localhost:3001 and the dev server on port 3002. Creates two local test users."""

from playwright.sync_api import sync_playwright
import uuid
import shutil

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=shutil.which("chromium"))
    url = "http://localhost:3002/"

    def browser():
        p = b.new_page()
        p.set_default_timeout(10000)

        p.goto(url)
        p.wait_for_selector(".intro")
        return p

    def login(p, email, create=True):
        p.click("#profile")
        p.fill("[name=email]", email)
        p.fill("[name=password]", password)
        p.click("#email [name=register]" if create else "#email button.action")
        p.wait_for_selector('#profile:text("My learning")')
        print("signed in")

    email = "user" + uuid.uuid4().hex + "@example.com"
    password = uuid.uuid4().hex
    p = browser()
    p.click(".intro .action")
    p.click("#mark")
    p.wait_for_selector("#mark[aria-pressed=true]")
    p.click(".logo")
    login(p, email)
    p.click("#profile")
    p.click("#import")
    p.wait_for_selector("#import", state="hidden")
    p.goto(url + "#page/1")
    p.click(".tools summary")
    p.fill("textarea", "Private note")
    p.click("#save")
    p.wait_for_selector('#notice:text("Note saved")')
    p.click("#bookmark")
    p.wait_for_selector("#bookmark[aria-pressed=true]")
    p.select_option("select", "TypeScript")
    p.click("#mark")
    p.wait_for_selector("#mark[aria-pressed=true]")
    p.click("#mark")
    p.wait_for_selector("#mark[aria-pressed=false]")
    q = browser()
    login(q, email, False)
    q.wait_for_selector(".intro")
    assert "1 of 51" in q.inner_text("#path .heading")
    q.click(".intro .action")
    q.click(".tools summary")
    assert (
        q.input_value("textarea") == "Private note"
        and q.input_value("select") == "TypeScript"
    )
    q.click("#profile")
    q.click("#logout")
    q.wait_for_selector('#profile:text("Sign in")')
    login(q, "other" + email)
    q.goto(url + "#page/1")
    q.click(".tools summary")
    assert not q.input_value("textarea")
    assert q.get_attribute("#bookmark", "aria-pressed") == "false"
    print("PASS cross-device and account switch")
    b.close()
