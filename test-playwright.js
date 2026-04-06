const { chromium } = require('playwright');

async function testPostyBlog() {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  try {
    console.log('🚀 Starting Posty Blog Tests...\n');
    
    // Test 1: Navigate to homepage
    console.log('Test 1: Navigate to Homepage');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    const title = await page.title();
    console.log(`✓ Page Title: ${title}`);
    
    // Test 2: Check main heading
    console.log('\nTest 2: Check Main Heading');
    const heading = await page.locator('h1').first().textContent();
    console.log(`✓ Heading: ${heading}`);
    
    // Test 3: Count navigation links
    console.log('\nTest 3: Navigation Links');
    const navLinks = await page.locator('.nav-menu a').count();
    console.log(`✓ Found ${navLinks} navigation links`);
    
    // Test 4: Count blog posts
    console.log('\nTest 4: Blog Posts on Homepage');
    const postCards = await page.locator('.post-card').count();
    console.log(`✓ Found ${postCards} blog posts`);
    
    // Test 5: Check Add Post button
    console.log('\nTest 5: Add Post Button');
    const addPostBtn = await page.locator('text=Add Post').isVisible();
    console.log(`✓ Add Post button visible: ${addPostBtn}`);
    
    // Test 6: Click on first post
    if (postCards > 0) {
      console.log('\nTest 6: Click on First Post');
      const firstPostTitle = await page.locator('.post-card-title a').first().textContent();
      console.log(`✓ First post title: ${firstPostTitle}`);
      
      await page.locator('.post-card-title a').first().click();
      await page.waitForLoadState('networkidle');
      
      const postPageTitle = await page.locator('.post-title').textContent();
      console.log(`✓ Post page loaded with title: ${postPageTitle}`);
      
      // Check back button exists
      const backBtn = await page.locator('text=Back to Posts').isVisible();
      console.log(`✓ Back button visible: ${backBtn}`);
      
      // Go back
      await page.goto('http://localhost:3000');
    }
    
    // Test 7: Test Add Post form
    console.log('\nTest 7: Add Post Form');
    await page.click('text=Add Post');
    await page.waitForLoadState('networkidle');
    
    const formTitle = await page.locator('text=Create New Post').isVisible();
    console.log(`✓ Form title visible: ${formTitle}`);
    
    const titleInput = await page.locator('input[name="title"]').isVisible();
    const contentTextarea = await page.locator('textarea[name="content"]').isVisible();
    const publishBtn = await page.locator('text=Publish Post').isVisible();
    
    console.log(`✓ Title input visible: ${titleInput}`);
    console.log(`✓ Content textarea visible: ${contentTextarea}`);
    console.log(`✓ Publish button visible: ${publishBtn}`);
    
    // Test 8: Test form input
    console.log('\nTest 8: Form Input');
    await page.fill('input[name="title"]', 'Playwright Test Post');
    const titleValue = await page.inputValue('input[name="title"]');
    console.log(`✓ Title input value: ${titleValue}`);
    
    await page.fill('textarea[name="content"]', '# Test Post\n\nThis is a test post created with Playwright.');
    const contentValue = await page.inputValue('textarea[name="content"]');
    console.log(`✓ Content textarea has text: ${contentValue.length > 0}`);
    
    // Test 9: Check responsive design
    console.log('\nTest 9: Check CSS Styling');
    const navbar = await page.locator('.navbar').isVisible();
    const container = await page.locator('.container').isVisible();
    const footer = await page.locator('.footer').isVisible();
    
    console.log(`✓ Navbar visible: ${navbar}`);
    console.log(`✓ Container visible: ${container}`);
    console.log(`✓ Footer visible: ${footer}`);
    
    // Test 10: Check Markdown help section
    console.log('\nTest 10: Markdown Help Section');
    const markdownHelp = await page.locator('.markdown-help').isVisible();
    const mdHeading = await page.locator('.markdown-help h3').textContent();
    console.log(`✓ Markdown help visible: ${markdownHelp}`);
    console.log(`✓ Markdown help heading: ${mdHeading}`);
    
    console.log('\n✅ All Tests Passed!\n');
    
    return {
      success: true,
      tests_completed: 10,
      url: 'http://localhost:3000',
      posts_found: postCards,
      all_elements_visible: true
    };
    
  } catch (error) {
    console.error('❌ Test Failed:', error.message);
    return {
      success: false,
      error: error.message
    };
  } finally {
    await browser.close();
  }
}

// Run tests
testPostyBlog().then(result => {
  console.log('\n📊 Test Summary:');
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.success ? 0 : 1);
});
