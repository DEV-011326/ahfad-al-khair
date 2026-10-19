<?php

namespace App\Http\Controllers;

use App\Enums\ContentStatus;
use App\Http\Requests\ContactRequest;
use App\Models\Activity;
use App\Models\Post;
use App\Models\Project;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicPageController extends Controller
{
    public function home(Request $request): Response
    {
        $locale = $this->locale($request);

        $posts = Post::query()
            ->published()
            ->with(['translations', 'category.translations', 'author:id,name'])
            ->latest('published_at')
            ->limit(3)
            ->get()
            ->map(fn (Post $post): array => $this->postCard($post, $locale));

        $activities = Activity::query()
            ->published()
            ->with(['translations', 'category.translations', 'project.translations'])
            ->latest('date')
            ->limit(3)
            ->get()
            ->map(fn (Activity $activity): array => $this->activityCard($activity, $locale));

        $projects = Project::query()
            ->published()
            ->with(['translations'])
            ->latest('published_at')
            ->limit(3)
            ->get()
            ->map(fn (Project $project): array => $this->projectCard($project, $locale));

        return Inertia::render('Home', [
            'locale' => $locale,
            'seo' => $this->seo('جمعية أحفاد الخير', 'مبادرات اجتماعية وتنموية بقلب إنساني واضح.', route('home')),
            'stats' => [
                'posts' => Post::query()->published()->count(),
                'activities' => Activity::query()->published()->count(),
                'projects' => Project::query()->published()->count(),
                'beneficiaries' => Activity::query()->published()->sum('beneficiaries_count'),
            ],
            'latestPosts' => $posts,
            'latestActivities' => $activities,
            'latestProjects' => $projects,
        ]);
    }

    public function about(Request $request): Response
    {
        $locale = $this->locale($request);

        return Inertia::render('About', [
            'locale' => $locale,
            'seo' => $this->seo('À propos - Ahfad Al-Khair', 'Découvrez la mission, les valeurs et le travail de terrain de l’association.', route('about')),
        ]);
    }

    public function activities(Request $request): Response
    {
        $locale = $this->locale($request);

        $activities = Activity::query()
            ->published()
            ->with(['translations', 'category.translations', 'project.translations'])
            ->latest('date')
            ->paginate(9)
            ->withQueryString()
            ->through(fn (Activity $activity): array => $this->activityCard($activity, $locale));

        return Inertia::render('Activities/Index', [
            'locale' => $locale,
            'seo' => $this->seo('Activités - Ahfad Al-Khair', 'Suivez les activités publiées par l’association.', route('activities.index')),
            'activities' => $activities,
        ]);
    }

    public function activityShow(Request $request, string $slug): Response
    {
        $locale = $this->locale($request);
        $activity = Activity::query()
            ->published()
            ->with(['translations', 'category.translations', 'project.translations'])
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Activities/Show', [
            'locale' => $locale,
            'seo' => $this->modelSeo($activity, $locale, route('activities.show', $activity)),
            'activity' => $this->activityDetail($activity, $locale),
        ]);
    }

    public function projects(Request $request): Response
    {
        $locale = $this->locale($request);

        $projects = Project::query()
            ->published()
            ->with(['translations'])
            ->latest('published_at')
            ->paginate(9)
            ->withQueryString()
            ->through(fn (Project $project): array => $this->projectCard($project, $locale));

        return Inertia::render('Projects/Index', [
            'locale' => $locale,
            'seo' => $this->seo('Projets - Ahfad Al-Khair', 'Les projets publiés et suivis par l’association.', route('projects.index')),
            'projects' => $projects,
        ]);
    }

    public function projectShow(Request $request, string $slug): Response
    {
        $locale = $this->locale($request);
        $project = Project::query()
            ->published()
            ->with([
                'translations',
                'activities' => fn ($query) => $query->published()->with(['translations']),
            ])
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Projects/Show', [
            'locale' => $locale,
            'seo' => $this->modelSeo($project, $locale, route('projects.show', $project)),
            'project' => $this->projectDetail($project, $locale),
        ]);
    }

    public function posts(Request $request): Response
    {
        $locale = $this->locale($request);

        $posts = Post::query()
            ->published()
            ->with(['translations', 'category.translations', 'author:id,name'])
            ->latest('published_at')
            ->paginate(9)
            ->withQueryString()
            ->through(fn (Post $post): array => $this->postCard($post, $locale));

        return Inertia::render('Posts/Index', [
            'locale' => $locale,
            'seo' => $this->seo('Actualités - Ahfad Al-Khair', 'Les dernières actualités publiées par l’association.', route('posts.index')),
            'posts' => $posts,
        ]);
    }

    public function postShow(Request $request, string $slug): Response
    {
        $locale = $this->locale($request);
        $post = Post::query()
            ->published()
            ->with(['translations', 'category.translations', 'author:id,name'])
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Posts/Show', [
            'locale' => $locale,
            'seo' => $this->modelSeo($post, $locale, route('posts.show', $post)),
            'post' => $this->postDetail($post, $locale),
        ]);
    }

    public function contact(Request $request): Response
    {
        $locale = $this->locale($request);

        return Inertia::render('Contact', [
            'locale' => $locale,
            'seo' => $this->seo('Contact - Ahfad Al-Khair', 'Contactez l’association pour proposer une initiative ou demander une information.', route('contact')),
        ]);
    }

    public function submitContact(ContactRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        \App\Models\ContactMessage::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'subject' => $validated['subject'] ?? null,
            'message' => $validated['message'],
            'ip_hash' => hash('sha256', ($request->ip() ?? '') . config('app.key')),
        ]);

        return back()->with('success', 'Message received.');
    }

    public function gallery(Request $request): Response
    {
        $locale = $this->locale($request);

        $galleries = \App\Models\Gallery::query()
            ->with(['cover', 'media'])
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Gallery/Index', [
            'locale' => $locale,
            'seo' => $this->seo('Galerie - Ahfad Al-Khair', 'Découvrez les galeries photos de l’association.', route('gallery.index')),
            'galleries' => $galleries,
        ]);
    }

    public function team(Request $request): Response
    {
        $locale = $this->locale($request);

        $members = \App\Models\Member::query()
            ->where('status', 'active')
            ->with(['user', 'photo'])
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Team/Index', [
            'locale' => $locale,
            'seo' => $this->seo('Équipe - Ahfad Al-Khair', 'Rencontrez l’équipe de l’association.', route('team')),
            'members' => $members,
        ]);
    }

    public function partners(Request $request): Response
    {
        $locale = $this->locale($request);

        $partners = \App\Models\Partner::query()
            ->where('is_active', true)
            ->with('logo')
            ->orderBy('order')
            ->get();

        return Inertia::render('Partners/Index', [
            'locale' => $locale,
            'seo' => $this->seo('Partenaires - Ahfad Al-Khair', 'Nos partenaires.', route('partners')),
            'partners' => $partners,
        ]);
    }

    public function transparency(Request $request): Response
    {
        $locale = $this->locale($request);

        return Inertia::render('Transparency/Index', [
            'locale' => $locale,
            'seo' => $this->seo('Transparence - Ahfad Al-Khair', 'Transparence financière et governance.', route('transparency')),
            'stats' => [
                'members' => \App\Models\Member::where('status', 'active')->count(),
                'activities' => Activity::query()->published()->count(),
                'projects' => Project::query()->published()->count(),
                'beneficiaries' => Activity::query()->published()->sum('beneficiaries_count'),
            ],
        ]);
    }

    public function search(Request $request): Response
    {
        $locale = $this->locale($request);
        $query = (string) $request->query('q', '');

        $posts = Post::query()
            ->published()
            ->whereHas('translations', function ($q) use ($query, $locale) {
                $q->where('locale', $locale)->where('title', 'like', "%{$query}%");
            })
            ->with(['translations', 'category.translations'])
            ->latest('published_at')
            ->limit(10)
            ->get()
            ->map(fn (Post $post): array => $this->postCard($post, $locale));

        $activities = Activity::query()
            ->published()
            ->whereHas('translations', function ($q) use ($query, $locale) {
                $q->where('locale', $locale)->where('title', 'like', "%{$query}%");
            })
            ->with(['translations', 'category.translations'])
            ->latest('date')
            ->limit(10)
            ->get()
            ->map(fn (Activity $activity): array => $this->activityCard($activity, $locale));

        return Inertia::render('Search/Index', [
            'locale' => $locale,
            'seo' => $this->seo('Recherche - Ahfad Al-Khair', 'Résultats de recherche.', route('search')),
            'query' => $query,
            'results' => [
                'posts' => $posts,
                'activities' => $activities,
            ],
        ]);
    }

    private function locale(Request $request): string
    {
        $locale = $request->query('locale', $request->session()->get('locale', 'ar'));
        $locale = in_array($locale, ['ar', 'fr'], true) ? $locale : 'ar';
        $request->session()->put('locale', $locale);
        app()->setLocale($locale);

        return $locale;
    }

    /**
     * @return array<string, string|null>
     */
    private function seo(string $title, string $description, string $canonical, ?string $image = null): array
    {
        return [
            'title' => $title,
            'description' => $description,
            'canonical' => $canonical,
            'ogImage' => $image,
        ];
    }

    /**
     * @return array<string, string|null>
     */
    private function modelSeo(Model $model, string $locale, string $canonical): array
    {
        $translation = $model->translation($locale);

        return $this->seo(
            $model->seo_title ?: (string) ($translation?->title ?? 'Ahfad Al-Khair'),
            $model->seo_description ?: (string) ($translation?->excerpt ?? $translation?->description ?? 'Ahfad Al-Khair'),
            $model->canonical_url ?: $canonical,
            $model->og_image_url ?: $model->cover_image_url,
        );
    }

    /**
     * @return array<string, mixed>
     */
    private function postCard(Post $post, string $locale): array
    {
        $translation = $post->translation($locale);

        return [
            'slug' => $post->slug,
            'title' => $translation?->title,
            'excerpt' => $translation?->excerpt,
            'image' => $post->cover_image_url,
            'publishedAt' => $post->published_at?->toDateString(),
            'category' => $post->category?->translation($locale)?->name,
            'author' => $post->author?->name,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function postDetail(Post $post, string $locale): array
    {
        return [
            ...$this->postCard($post, $locale),
            'content' => $post->translation($locale)?->content,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function activityCard(Activity $activity, string $locale): array
    {
        $translation = $activity->translation($locale);

        return [
            'slug' => $activity->slug,
            'title' => $translation?->title,
            'description' => $translation?->description,
            'image' => $activity->cover_image_url,
            'date' => $activity->date?->toDateString(),
            'location' => $activity->location,
            'beneficiariesCount' => $activity->beneficiaries_count,
            'category' => $activity->category?->translation($locale)?->name,
            'project' => $activity->project?->translation($locale)?->title,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function activityDetail(Activity $activity, string $locale): array
    {
        $translation = $activity->translation($locale);

        return [
            ...$this->activityCard($activity, $locale),
            'objectives' => $translation?->objectives,
            'results' => $translation?->results,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function projectCard(Project $project, string $locale): array
    {
        $translation = $project->translation($locale);

        return [
            'slug' => $project->slug,
            'title' => $translation?->title,
            'description' => $translation?->description,
            'image' => $project->cover_image_url,
            'startDate' => $project->start_date?->toDateString(),
            'endDate' => $project->end_date?->toDateString(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function projectDetail(Project $project, string $locale): array
    {
        return [
            ...$this->projectCard($project, $locale),
            'objectives' => $project->translation($locale)?->objectives,
            'activities' => $project->activities
                ->where('status', ContentStatus::Published)
                ->map(fn (Activity $activity): array => $this->activityCard($activity, $locale))
                ->values(),
        ];
    }

    public function mission(Request $request): Response
    {
        $locale = $this->locale($request);

        return Inertia::render('Mission', [
            'locale' => $locale,
            'seo' => $this->seo('Notre Mission - Ahfad Al-Khair', 'Notre mission et nos objectifs.', route('mission')),
        ]);
    }

    public function valeurs(Request $request): Response
    {
        $locale = $this->locale($request);

        return Inertia::render('Valeurs', [
            'locale' => $locale,
            'seo' => $this->seo('Nos Valeurs - Ahfad Al-Khair', 'Les valeurs qui guident notre action.', route('valeurs')),
        ]);
    }

    public function domaines(Request $request): Response
    {
        $locale = $this->locale($request);

        return Inertia::render('Domaines', [
            'locale' => $locale,
            'seo' => $this->seo('Nos Domaines d\'Action - Ahfad Al-Khair', 'Nos domaines d\'intervention.', route('domaines')),
        ]);
    }

    public function galleryShow(Request $request, string $slug): Response
    {
        $locale = $this->locale($request);

        $gallery = \App\Models\Gallery::query()
            ->with(['cover', 'media', 'translations'])
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Gallery/Show', [
            'locale' => $locale,
            'seo' => $this->seo($gallery->translation($locale)?->title ?? 'Galerie', 'Galerie photos.', route('gallery.show', $gallery)),
            'gallery' => $gallery,
        ]);
    }
}
