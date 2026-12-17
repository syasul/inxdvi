<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicPagesAndLeadTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_pages_return_200_with_initial_html_and_seo_tags(): void
    {
        foreach (['/', '/demo', '/blog', '/sitemap.xml'] as $uri) {
            $response = $this->get($uri);
            $response->assertStatus(200);
            $this->assertStringNotContainsString('[ISI', $response->getContent());
        }

        $home = $this->get('/');
        $home->assertSee('Web &amp; aplikasi yang bikin bisnismu lebih gampang dapat order', false);
        $home->assertSee('rel="canonical"', false);
        $home->assertSee('og:image', false);
    }

    public function test_lead_form_validates_and_stores_submission(): void
    {
        $invalid = $this->postJson('/konsultasi', []);
        $invalid->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'business_type', 'need']);

        $valid = $this->postJson('/konsultasi', [
            'name' => 'Andi Wijaya',
            'business_type' => 'Toko Retail',
            'need' => 'Butuh sistem kasir dan website order',
        ]);
        $valid->assertStatus(201);
        $this->assertDatabaseHas('leads', [
            'name' => 'Andi Wijaya',
            'business_name' => 'Toko Retail',
        ]);
    }

    public function test_lead_form_ignores_honeypot_spam(): void
    {
        $spam = $this->postJson('/konsultasi', [
            'name' => 'Spam Bot',
            'business_type' => 'Bot',
            'need' => 'Spam message',
            'website_url' => 'https://spam.example.com',
        ]);

        $spam->assertStatus(200);
        $this->assertDatabaseMissing('leads', ['name' => 'Spam Bot']);
    }
}
