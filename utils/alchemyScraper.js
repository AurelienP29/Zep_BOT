const puppeteer = require('puppeteer');

async function captureAlchemy() {
    const browser = await puppeteer.launch({
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();

    try {
        await page.goto('https://www.gfviolet.com.br/db/', { waitUntil: 'networkidle2', timeout: 60000 });

        await new Promise(resolve => setTimeout(resolve, 5000));

        const element = await page.$('.alchemy-container');

        if (element) {
            const imageBuffer = await element.screenshot();
            return imageBuffer;
        }

        throw new Error("Élément .alchemy-container non trouvé");
    } catch (e) {
        throw e;
    } finally {
        if (browser) await browser.close();
    }
}

module.exports = { captureAlchemy };