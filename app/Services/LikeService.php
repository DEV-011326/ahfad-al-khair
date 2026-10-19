<?php

namespace App\Services;

use App\Models\Like;
use App\Models\User;
use App\Models\VisitorLike;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

class LikeService
{
    public function __construct(
        protected Request $request,
        protected VisitorIdentityService $visitorIdentity
    ) {}

    /**
     * Toggle a like on a model.
     */
    public function toggle(Model $likeable): array
    {
        $user = $this->request->user();

        if ($user !== null) {
            return $this->toggleForUser($user, $likeable);
        }

        return $this->toggleForVisitor($likeable);
    }

    /**
     * @return array{liked: bool, count: int}
     */
    protected function toggleForUser(User $user, Model $likeable): array
    {
        $like = Like::where('user_id', $user->id)
            ->where('likeable_type', $likeable->getMorphClass())
            ->where('likeable_id', $likeable->id)
            ->first();

        if ($like !== null) {
            $like->delete();
        } else {
            Like::create([
                'user_id' => $user->id,
                'likeable_type' => $likeable->getMorphClass(),
                'likeable_id' => $likeable->id,
            ]);
        }

        return [
            'liked' => $like === null,
            'count' => $this->count($likeable),
        ];
    }

    /**
     * @return array{liked: bool, count: int}
     */
    protected function toggleForVisitor(Model $likeable): array
    {
        $visitorId = $this->visitorIdentity->getVisitorId();
        $likeableType = $likeable->getMorphClass();

        $like = VisitorLike::where('visitor_id', $visitorId)
            ->where('likeable_type', $likeableType)
            ->where('likeable_id', $likeable->id)
            ->first();

        if ($like !== null) {
            $like->delete();
        } else {
            VisitorLike::create([
                'visitor_id' => $visitorId,
                'likeable_type' => $likeableType,
                'likeable_id' => $likeable->id,
                'ip_hash' => $this->visitorIdentity->getIpHash(),
            ]);
        }

        return [
            'liked' => $like === null,
            'count' => $this->count($likeable),
        ];
    }

    public function count(Model $likeable): int
    {
        return Like::where('likeable_type', $likeable->getMorphClass())
            ->where('likeable_id', $likeable->id)
            ->count()
            + VisitorLike::where('likeable_type', $likeable->getMorphClass())
                ->where('likeable_id', $likeable->id)
                ->count();
    }

    public function isLikedBy(?User $user, Model $likeable): bool
    {
        if ($user !== null) {
            return Like::where('user_id', $user->id)
                ->where('likeable_type', $likeable->getMorphClass())
                ->where('likeable_id', $likeable->id)
                ->exists();
        }

        $visitorId = $this->visitorIdentity->getVisitorId();

        return VisitorLike::where('visitor_id', $visitorId)
            ->where('likeable_type', $likeable->getMorphClass())
            ->where('likeable_id', $likeable->id)
            ->exists();
    }
}