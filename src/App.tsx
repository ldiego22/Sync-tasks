setNewComment(e.target.value)} rows={2} />
                    <button onClick={addComment} style={{ padding: '8px 15px', background: '#00205B', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Send</button>
                  </div>
                )}
              </div>
            </div>

            <div style={{ backgroundColor: 'white', padding: '15px 25px', display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #e1e4e8' }}>
              {!isCreating ? <button type="button" onClick={() => deleteTask(modalTask.id)} style={{ padding: '10px 15px', background: 'white', color: '#EF3A47', border: '1px solid #EF3A47', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Delete Ticket</button> : <div></div>}
              <button type="button" onClick={handleSaveModal} className="btn-efx" style={{ padding: '10px 25px', fontSize: '14px' }}>{isCreating ? 'Create Ticket' : 'Save Changes'}</button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default App