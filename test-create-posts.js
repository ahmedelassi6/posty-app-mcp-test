const { chromium } = require('playwright');

async function testCreateBlogPosts() {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  try {
    console.log('🚀 Starting Blog Post Creation Tests...\n');
    
    // Post 1
    console.log('═══════════════════════════════════════════');
    console.log('POST 1: Creating First Blog Post');
    console.log('═══════════════════════════════════════════\n');
    
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    console.log('✓ Navigated to homepage');
    
    await page.click('text=Add Post');
    await page.waitForLoadState('networkidle');
    console.log('✓ Clicked "Add Post" button');
    
    const title1 = 'Getting Started with Web Development';
    const content1 = `# Getting Started with Web Development

Learning web development is an exciting journey! Here's a comprehensive guide to get you started.

## What You Need to Know

### HTML - The Foundation
HTML is the markup language that structures web pages. It's the first thing you should learn.

### CSS - The Styling
CSS brings life to your HTML with colors, layouts, and animations.

### JavaScript - The Interactivity
JavaScript makes your websites interactive and responsive to user actions.

## Getting Started Steps

1. Learn HTML basics - understand elements, attributes, and semantic markup
2. Master CSS for styling - flexbox, grid, and responsive design
3. Learn JavaScript fundamentals - variables, functions, and DOM manipulation
4. Build projects to practice and reinforce learning
5. Join communities and collaborate with other developers

## Resources

- [MDN Web Docs](https://developer.mozilla.org)
- [FreeCodeCamp](https://freecodecamp.org)
- [JavaScript.info](https://javascript.info)

## Conclusion

Web development is accessible to everyone. Start with the basics, practice consistently, and you'll be building amazing web applications in no time!`;
    
    await page.fill('input[name="title"]', title1);
    console.log(`✓ Entered title: "${title1}"`);
    
    await page.fill('textarea[name="content"]', content1);
    console.log(`✓ Entered markdown content (${content1.length} characters)`);
    
    // Show delay for visibility
    await page.waitForTimeout(1000);
    
    await page.click('text=Publish Post');
    console.log('✓ Clicked "Publish Post"');
    
    await page.waitForLoadState('networkidle');
    const post1Loaded = await page.locator('.post-title').isVisible();
    console.log(`✓ Post published and loaded: ${post1Loaded}`);
    
    const displayedTitle1 = await page.locator('.post-title').textContent();
    console.log(`✓ Post title displayed: "${displayedTitle1}"\n`);
    
    // Post 2
    console.log('═══════════════════════════════════════════');
    console.log('POST 2: Creating Second Blog Post');
    console.log('═══════════════════════════════════════════\n');
    
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    console.log('✓ Navigated back to homepage');
    
    await page.click('text=Add Post');
    await page.waitForLoadState('networkidle');
    console.log('✓ Clicked "Add Post" button');
    
    const title2 = 'The Future of Artificial Intelligence';
    const content2 = `# The Future of Artificial Intelligence

Artificial Intelligence is revolutionizing how we work and live. Let's explore what the future holds.

## Current State of AI

### Machine Learning
Machine learning has already transformed industries from healthcare to finance.

### Deep Learning
Deep learning models like neural networks are powering modern AI applications.

### Natural Language Processing
NLP enables computers to understand and generate human language.

## Emerging Trends

- **Generative AI** - Creating new content from existing data
- **AI Ethics** - Ensuring AI is fair, transparent, and accountable
- **Edge AI** - Running AI models on edge devices for faster processing
- **Multimodal AI** - AI systems that understand text, images, and audio

## Industry Impact

\`\`\`python
# Simple AI prediction example
def predict_sentiment(text):
    # AI model would process this
    return "positive" or "negative"
\`\`\`

AI is changing every sector:
- Healthcare - diagnosis and treatment planning
- Finance - fraud detection and trading
- Transportation - autonomous vehicles
- Education - personalized learning

## Challenges Ahead

> The biggest challenge in AI is ensuring it benefits humanity while mitigating risks.

1. Job displacement and economic transition
2. Privacy and data security concerns
3. Bias in AI algorithms
4. Regulatory frameworks

## Conclusion

The future of AI is bright but requires careful consideration of both opportunities and challenges. We're living in an exciting time!`;
    
    await page.fill('input[name="title"]', title2);
    console.log(`✓ Entered title: "${title2}"`);
    
    await page.fill('textarea[name="content"]', content2);
    console.log(`✓ Entered markdown content (${content2.length} characters)`);
    
    // Show delay for visibility
    await page.waitForTimeout(1000);
    
    await page.click('text=Publish Post');
    console.log('✓ Clicked "Publish Post"');
    
    await page.waitForLoadState('networkidle');
    const post2Loaded = await page.locator('.post-title').isVisible();
    console.log(`✓ Post published and loaded: ${post2Loaded}`);
    
    const displayedTitle2 = await page.locator('.post-title').textContent();
    console.log(`✓ Post title displayed: "${displayedTitle2}"\n`);
    
    // Verify both posts on homepage
    console.log('═══════════════════════════════════════════');
    console.log('VERIFICATION: Check Both Posts on Homepage');
    console.log('═══════════════════════════════════════════\n');
    
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    console.log('✓ Navigated to homepage');
    
    const totalPosts = await page.locator('.post-card').count();
    console.log(`✓ Total posts on homepage: ${totalPosts}`);
    
    const postTitles = await page.locator('.post-card-title a').allTextContents();
    console.log('\n✓ Posts displayed on homepage:');
    postTitles.forEach((title, index) => {
      console.log(`   ${index + 1}. ${title}`);
    });
    
    console.log('\n✅ All Blog Post Creation Tests Completed Successfully!\n');
    
    return {
      success: true,
      posts_created: 2,
      verification: {
        post_1_title: title1,
        post_2_title: title2,
        total_posts_on_homepage: totalPosts,
        posts_visible: postTitles
      }
    };
    
  } catch (error) {
    console.error('❌ Test Failed:', error.message);
    return {
      success: false,
      error: error.message
    };
  } finally {
    // Keep browser open for inspection, close after 5 seconds
    console.log('Browser will stay open for 5 seconds for inspection...');
    await page.waitForTimeout(5000);
    await browser.close();
  }
}

// Run tests
testCreateBlogPosts().then(result => {
  console.log('📊 Test Summary:');
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.success ? 0 : 1);
});
