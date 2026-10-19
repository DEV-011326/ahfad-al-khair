import UsersForm from './Create'

type Props = Parameters<typeof UsersForm>[0]

export default function UsersEdit(props: Props) {
    return <UsersForm {...props} />
}
