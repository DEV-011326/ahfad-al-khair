<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\MemberRequest;
use App\Models\Member;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class MemberController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Member::class);

        $members = Member::with(['user', 'photo'])
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Members/Index', [
            'members' => $members,
        ]);
    }

    public function create(): Response
    {
        $this->authorize('create', Member::class);

        return Inertia::render('Admin/Members/Create', [
            'users' => User::whereDoesntHave('member')->get(),
            'media' => \App\Models\Media::all(),
        ]);
    }

    public function store(MemberRequest $request): RedirectResponse
    {
        $this->authorize('create', Member::class);

        Member::create($request->validated());

        return redirect()->route('admin.members.index')->with('success', 'Member created successfully.');
    }

    public function edit(Member $member): Response
    {
        $this->authorize('update', $member);

        return Inertia::render('Admin/Members/Edit', [
            'member' => $member->load('user', 'photo'),
            'media' => \App\Models\Media::all(),
        ]);
    }

    public function update(MemberRequest $request, Member $member): RedirectResponse
    {
        $this->authorize('update', $member);

        $member->update($request->validated());

        return redirect()->route('admin.members.index')->with('success', 'Member updated successfully.');
    }

    public function destroy(Member $member): RedirectResponse
    {
        $this->authorize('delete', $member);

        $member->delete();

        return redirect()->route('admin.members.index')->with('success', 'Member deleted successfully.');
    }
}