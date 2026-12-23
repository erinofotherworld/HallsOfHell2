import {test, expect} from '@playwright/test';

test('the Sanctum page should load successfully', async ({page}) => {
await page.goto('http://localhost:5500/TheSanctum.html');
const title = await page.title();
expect(title).toBe('The Sanctum — Halls of Hell');
})

test('the Abyssal Gate page should load successfully', async ({page}) => {
await page.goto('http://localhost:5500/TheAbyssalGate.html');
const title = await page.title();
expect(title).toBe('The Abyssal Gate — Halls of Hell');
})

test('the Black Flame page should load successfully', async ({page}) => {
await page.goto('http://localhost:5500/TheBlackFlame.html');
const title = await page.title();
expect(title).toBe('The Black Flame — Halls of Hell');
})

test('the Drawing Room page should load successfully', async ({page}) => {
await page.goto('http://localhost:5500/TheDrawingRoom.html');
const title = await page.title();
expect(title).toBe('The Drawing Room — Halls of Hell');
})

test('the Hearthstone page should load successfully', async ({page}) => {
await page.goto('http://localhost:5500/TheHearthstone.html');
const title = await page.title();
expect(title).toBe('The Hearthstone — Halls of Hell');
})

test('the Priestess Chamber page should load successfully', async ({page}) => {
await page.goto('http://localhost:5500/ThePriestessChamber.html');
const title = await page.title();
expect(title).toBe('The Priestess Chamber — Halls of Hell');
})