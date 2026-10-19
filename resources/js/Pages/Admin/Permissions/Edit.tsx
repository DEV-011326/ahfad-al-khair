import PermissionsForm from './Create'

type Props = Parameters<typeof PermissionsForm>[0]

export default function PermissionsEdit(props: Props) {
    return <PermissionsForm {...props} />
}
