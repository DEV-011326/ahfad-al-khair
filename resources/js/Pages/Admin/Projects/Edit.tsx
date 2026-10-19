import ProjectsForm from './Create'

type Props = Parameters<typeof ProjectsForm>[0]

export default function ProjectsEdit(props: Props) {
    return <ProjectsForm {...props} />
}


