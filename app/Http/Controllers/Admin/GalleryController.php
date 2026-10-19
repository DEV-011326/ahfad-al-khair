<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\GalleryRequest;
use App\Models\Gallery;
use App\Models\Media;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class GalleryController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Gallery::class);

        $galleries = Gallery::with(['cover', 'media', 'translations'])
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Gallery/Index', [
            'galleries' => $galleries,
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', Gallery::class);

        return Inertia::render('Admin/Gallery/Create', [
            'media' => Media::all(),
        ]);
    }

    public function store(GalleryRequest $request): RedirectResponse
    {
        $this->authorize('create', Gallery::class);

        $gallery = Gallery::create([
            'slug' => $request->validated('slug'),
            'cover_media_id' => $request->validated('cover_media_id'),
            'order' => $request->validated('order', 0),
        ]);

        foreach (['ar', 'fr'] as $locale) {
            $gallery->translations()->create([
                'locale' => $locale,
                'title' => $request->validated("translations.{$locale}.title"),
                'description' => $request->validated("translations.{$locale}.description", null),
            ]);
        }

        return redirect()->route('admin.gallery.index')->with('success', 'Gallery created successfully.');
    }

    public function edit(Gallery $gallery): Response
    {
        $this->authorize('update', $gallery);

        return Inertia::render('Admin/Gallery/Edit', [
            'gallery' => $gallery->load('translations', 'cover', 'media'),
            'media' => Media::all(),
        ]);
    }

    public function update(GalleryRequest $request, Gallery $gallery): RedirectResponse
    {
        $this->authorize('update', $gallery);

        $gallery->update([
            'slug' => $request->validated('slug'),
            'cover_media_id' => $request->validated('cover_media_id'),
            'order' => $request->validated('order', 0),
        ]);

        foreach (['ar', 'fr'] as $locale) {
            $gallery->translations()->updateOrCreate(
                ['gallery_id' => $gallery->id, 'locale' => $locale],
                [
                    'title' => $request->validated("translations.{$locale}.title"),
                    'description' => $request->validated("translations.{$locale}.description", null),
                ]
            );
        }

        return redirect()->route('admin.gallery.index')->with('success', 'Gallery updated successfully.');
    }

    public function destroy(Gallery $gallery): RedirectResponse
    {
        $this->authorize('delete', $gallery);

        $gallery->delete();

        return redirect()->route('admin.gallery.index')->with('success', 'Gallery deleted successfully.');
    }
}