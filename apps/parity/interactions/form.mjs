// What a person does here; check-parity compares focus, state and (with `shot`) the pixels with React.
export default [
	{ example: 'Message', click: 'role=button[name="Send message"]', wait: 400, shot: true, label: 'sending it empty shows the errors and focuses the first' },
	{ example: 'Message', type: 'Acme', wait: 300, shot: true, label: 'typing clears the first error' },
	{ example: 'Message', click: 'role=textbox[name="Site"]', type: 'acme.com', wait: 200, label: 'a valid site' },
	{ example: 'Message', click: 'role=button[name="Send message"]', wait: 1200, shot: true, label: 'the server says Acme already has an message open' },
]
