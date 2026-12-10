const {validateReading,SLOTS}=require('../src/utils/validation');const {ranges,validDate}=require('../src/utils/dateUtils');
const good={date:'2026-10-15',slot:SLOTS[0],value:110};const now='2026-10-15';
test('accepts bounds',()=>{for(const value of [40,600])expect(validateReading({...good,value},now)).toBeNull();});
test.each([39,601,100.5,true,[],{},'1e2'])('rejects invalid value %p',value=>expect(validateReading({...good,value},now)).toMatch(/whole number/));
test.each([undefined,null,'',' '])('requires value %p',value=>expect(validateReading({...good,value},now)).toBe('Please enter a glucose value.'));
test('rejects future and invalid dates',()=>{expect(validateReading({...good,date:'2026-10-16'},now)).toMatch(/future/);expect(validDate('2026-02-30')).toBe(false);expect(validDate('2024-02-29')).toBe(true);});
test('rejects unknown slots',()=>expect(validateReading({...good,slot:'Other'},now)).toMatch(/slot/));
test('report date ranges',()=>expect(ranges('2026-10-15')).toEqual({daily:['2026-10-15','2026-10-15'],monthToDate:['2026-10-01','2026-10-15'],monthly:['2026-09-01','2026-09-30']}));
test('handles year boundary and leap month',()=>{expect(ranges('2026-01-10').monthly).toEqual(['2025-12-01','2025-12-31']);expect(ranges('2024-03-01').monthly).toEqual(['2024-02-01','2024-02-29']);});

