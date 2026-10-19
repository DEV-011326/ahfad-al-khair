import MembersForm from './Create'

type Props = Parameters<typeof MembersForm>[0]

export default function MembersEdit(props: Props) {
    return <MembersForm {...props} />
}


