/* import { test, expect } from '@playwright/test';
import 'dotenv/config';

const token = process.env.GITHUB_TOKEN;

if (!token) {
    throw new Error("GitHub token is missing");
}

test.describe('GitHub API Tests', () => {

    test('TC01 - Create Repository', async ({ request }) => {

        const response = await request.post(
            'https://api.github.com/user/repos',
            {
                headers: {
                    'Accept': 'application/vnd.github+json',
                    'Authorization': `Bearer ${token}`,
                    'X-GitHub-Api-Version': '2026-03-10',
                    'Content-Type': 'application/json'
                },

                data: {
                    name: `playwright-api-practice`,
                    description: 'Created using Playwright API Automation',
                    private: false,
                    auto_init: true
                }
            }
        );

        expect(response.status()).toBe(201); //Status assertion

        const responseBody = await response.json(); //Extracting the response

        console.log(responseBody);

    });


    test('TC02 - Get Repository', async ({ request }) => {

    const response = await request.get(
        'https://api.github.com/repos/Aravinth3636/playwright-api-practice',
        {
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${token}`,
                'X-GitHub-Api-Version': '2026-03-10',
                'Content-Type': 'application/json'
            }
        }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log(responseBody);

});

test('TC03 - Update Repository', async ({ request }) => {

    const response = await request.patch(
        'https://api.github.com/repos/Aravinth3636/playwright-api-practice',
        {
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${token}`,
                'X-GitHub-Api-Version': '2026-03-10',
                'Content-Type': 'application/json'
            },

            data: {
                description: 'Updated using Playwright PATCH API Automation'
            }
        }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log(responseBody);

});

test('TC04 - Delete Repository', async ({ request }) => {

    const response = await request.delete(
        'https://api.github.com/repos/Aravinth3636/playwright-api-practice',
        {
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${token}`,
                'X-GitHub-Api-Version': '2026-03-10',
                'Content-Type': 'application/json'
            }
        }
    );

    expect(response.status()).toBe(204);

    console.log("Repository deleted successfully");

});

test('TC05 - Get Repository after deletion', async ({ request }) => {

    const response = await request.get(
        'https://api.github.com/repos/Aravinth3636/playwright-api-practice',
        {
            headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': `Bearer ${token}`,
                'X-GitHub-Api-Version': '2026-03-10',
                'Content-Type': 'application/json'
            }
        }
    );

    expect(response.status()).toBe(404);

    const responseBody = await response.json();

    console.log(responseBody);

});

}); */