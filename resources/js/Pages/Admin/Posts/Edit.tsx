import PostsForm from './Create'

type Props = Parameters<typeof PostsForm>[0]

export default function PostsEdit(props: Props) {
    return <PostsForm {...props} />
}


