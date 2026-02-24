
export class HackerNewsPage {
  constructor(page) {
    this.page = page;
    this.stories = page.locator('.athing');
    this.storyTitles = page.locator('.athing .titleline > a');
    this.scores = page.locator('.score');
    this.moreLink = page.locator('a.morelink');
  }

  async goto() {
    await this.page.goto('/');
  }

  async getStoryCount() {
    return await this.stories.count();
  }

  async getRawScores() {
    return await this.scores.allTextContents();
  }

  async clickFirstStory(context) {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      this.storyTitles.first().click()
    ]);
    await newPage.waitForLoadState();
    return newPage;
  }

  async clickFirstComments() {
    const commentLink = this.page.locator('.subtext a:has-text("comment")').first();
    if (await commentLink.isVisible()) {
      await commentLink.click();
    }
  }

  async clickMore() {
    await this.moreLink.click();
  }
}
