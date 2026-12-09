// What a person does with the tables; check-parity compares focus, state and (with `shot`) the pixels with React.
export default [
	{ example: 'Restaurants', hover: 'role=cell[name="Acme Cafe"]', wait: 300, shot: true, label: 'hover fills the row' },
	{ example: 'Creators', focus: 'role=region[name="Creators"]', wait: 200, shot: true, label: 'the framed table takes focus as a region' },
]
