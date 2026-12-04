import { Link } from 'react-router'
import { EmptyState } from '../components/EmptyState/EmptyState'

export function Introuvable() {
  return (
    <>
      <title>Introuvable — Garantix</title>
      <meta name="description" content="Cette page n’existe pas, ou cet achat n’est pas dans le coffre." />
      <h1 className="visually-hidden">Page introuvable</h1>
      <EmptyState titre="Cet achat n’est pas dans le coffre" action={<Link to="/">Revenir au coffre</Link>}>
        L’adresse est peut-être incomplète, ou l’achat a été retiré.
      </EmptyState>
    </>
  )
}
