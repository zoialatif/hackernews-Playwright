
import { test, expect } from '@playwright/test';
import { HackerNewsPage } from '../pages/HackerNewsPage';
import { validateDescendingOrder, cleanScores } from '../utils/rankingUtils';

test.describe.parallel('Advanced Hacker News Automation Suite', () => {

  test('Homepage validation with edge handling', async ({ page }) => {
    const hn = new HackerNewsPage(page);
    await hn.goto();

    const count = await hn.getStoryCount();
    expect(count).toBeGreaterThanOrEqual(30);

    const titles = await hn.storyTitles.all();
    for (const title of titles) {
      await expect(title).toBeVisible();
      await expect(title).toHaveAttribute('href', /.+/);
    }
  });

  test('Advanced ranking validation', async ({ page }) => {
    const hn = new HackerNewsPage(page);
    await hn.goto();

    const rawScores = await hn.getRawScores();
    const scores = cleanScores(rawScores);

    expect(scores.length).toBeGreaterThan(0);
    expect(validateDescendingOrder(scores)).toBeTruthy();
  });

  test('Navigation workflow with external validation', async ({ page, context }) => {
    const hn = new HackerNewsPage(page);
    await hn.goto();

    const newPage = await hn.clickFirstStory(context);
    await expect(newPage.url()).not.toContain('news.ycombinator.com');

    await page.bringToFront();
    await hn.clickFirstComments();

    const comments = page.locator('.comment');
    if (await comments.count() > 0) {
      await expect(comments.first()).toBeVisible();
    }
  });

  test('Pagination validation with comparison', async ({ page }) => {
    const hn = new HackerNewsPage(page);
    await hn.goto();

    const firstPageTitles = await hn.storyTitles.allTextContents();
    await hn.clickMore();

    await expect(page).toHaveURL(/news\?p=2/);

    const secondPageTitles = await hn.storyTitles.allTextContents();
    expect(secondPageTitles).not.toEqual(firstPageTitles);
  });

});
