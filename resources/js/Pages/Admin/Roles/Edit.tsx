import RolesForm from './Create'

type Props = Parameters<typeof RolesForm>[0]

export default function RolesEdit(props: Props) {
    return <RolesForm {...props} />
}
