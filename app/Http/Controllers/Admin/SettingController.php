<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SettingRequest;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Setting::class);

        $settings = Setting::latest()->paginate(15)->withQueryString();

        return Inertia::render('Admin/Settings/Index', [
            'settings' => $settings,
        ]);
    }

    public function update(SettingRequest $request, Setting $setting): RedirectResponse
    {
        $this->authorize('update', $setting);

        $setting->update(['value' => $request->validated('value')]);

        return redirect()->route('admin.settings.index')->with('success', 'Setting updated.');
    }
}