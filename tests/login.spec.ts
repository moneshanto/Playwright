import {test, expect} from '@playwright/test';

test('login page', async({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    
    //Validate Images are present

    await expect(page.getByRole('img', { name: 'company-branding' })).toBeVisible()
    console.log('Company brand is present')
    await expect(page.getByRole('img', { name: 'orangehrm-logo' })).toBeVisible()
    console.log('orangehrm-logo is present')
    
    //Validate Tile is present

    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
    console.log('heading is present')

    // Validate Login Clue is present

    await expect(page.getByText('Username : Admin')).toBeVisible()
    await expect(page.getByText('Password : admin123')).toBeVisible()
    console.log('Username & Password clue is present')

    // Validate Username

    await expect(page.getByText('Username', { exact: true })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeEmpty()
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeEditable()
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeEnabled()
    await expect(page.getByRole('textbox', { name: 'Username' })).toHaveAttribute('placeholder', 'Username')
    console.log('Username field is present')

    // validate Password

    await expect(page.getByText('Password', { exact: true })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeEmpty()
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeEditable()
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeEnabled()
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveAttribute('placeholder', 'Password')
    console.log('Password field is present')

    // Login button validation

    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Login' })).toBeEnabled()
    console.log('Login button is present')

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Required').first()).toBeVisible()
    await expect(page.getByText('Required').nth(1)).toBeVisible()
   
    //Forgot Password link validation

    await expect(page.getByText('Forgot your password?')).toBeVisible()
    await expect(page.getByText('Forgot your password?')).toBeEnabled()
    console.log('Forgot your password? link is present')

    await page.getByRole('textbox', { name: 'Username' }).fill('Admin')
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123')

    await expect(page.getByText('Required').first()).toBeHidden()
    await expect(page.getByText('Required').nth(1)).toBeHidden()

    await page.getByRole('button', { name: 'Login' }).click();
    
    
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
    console.log('Login Successful')
    console.log('Redirected to Dashboard page')

})